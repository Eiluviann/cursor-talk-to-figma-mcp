import {
	isSessionReplyState,
	MAX_CHANNEL_LENGTH,
	parseDesignRequestSubmission,
	parseSessionIdentity,
	type DesignRequest,
	type DesignRequestState,
	type DesignRequestSubmission,
} from '../design-requests/protocol.js';
import type { BackgroundSessionQueue } from './background-session.js';
import { isPairingCodeValid } from './pairing-code.js';
import type { SessionDirectory } from './session-directory.js';

/** The part of a relay socket the router uses. */
export type RelaySocket = { send(data: string): unknown; readonly readyState: number };

export type DesignRequestRouterDependencies<Socket extends RelaySocket> = {
	readonly pairingCode: string;
	readonly sessions: SessionDirectory<Socket>;
	/** Undefined when background sessions are turned off. */
	readonly background: BackgroundSessionQueue | undefined;
	/** The channel a socket has joined, if any. */
	readonly getChannelOf: (socket: Socket) => string | undefined;
	readonly listChannelSockets: (channel: string) => Iterable<Socket>;
};

type TrackedRequest<Socket> = {
	readonly request: DesignRequest;
	/** The session the request was delivered to; undefined for background runs, which answer through the queue. */
	readonly sessionId: string | undefined;
};

const OPEN_READY_STATE = 1;
const MAX_TRACKED_REQUESTS = 500;
const FINAL_STATES: ReadonlySet<DesignRequestState> = new Set(['done', 'failed', 'cancelled']);

/**
 * Routes prompts from the plugin panel to the session that owns the selection,
 * or to a background session, and relays their answers back. Only sockets that
 * proved the pairing code may send prompts or see sessions.
 */
export class DesignRequestRouter<Socket extends RelaySocket> {
	readonly #dependencies: DesignRequestRouterDependencies<Socket>;
	readonly #pairedSockets = new WeakSet<Socket>();
	readonly #requestsById = new Map<string, TrackedRequest<Socket>>();

	constructor(dependencies: DesignRequestRouterDependencies<Socket>) {
		this.#dependencies = dependencies;
	}

	/**
	 * Records the identity a server sent with its join message. Only a server that
	 * read the pairing code counts, so a web page cannot pose as a session.
	 */
	registerJoin(socket: Socket, joinMessage: Record<string, unknown>, channel: string): void {
		const identity = joinMessage.role === 'mcp-server' ? parseSessionIdentity(joinMessage.identity) : undefined;
		if (identity === undefined || !isPairingCodeValid(joinMessage.pairingCode, this.#dependencies.pairingCode)) {
			this.#dependencies.sessions.removeSocket(socket);
			return;
		}
		this.#dependencies.sessions.registerServer(socket, identity, channel);
	}

	/**
	 * The owner the plugin stamps on what a command from this socket makes: the
	 * socket's registered session, or none, whatever the message itself claims.
	 */
	getCommandOwner(socket: Socket): { id: string; label: string } | undefined {
		const identity = this.#dependencies.sessions.getOnlineSession(socket)?.identity;
		return identity === undefined ? undefined : { id: identity.id, label: identity.label };
	}

	handleClose(socket: Socket): void {
		this.#dependencies.sessions.removeSocket(socket);
	}

	/**
	 * Handles the message types the router owns.
	 * @returns True when the message was one of them, so the relay does nothing else with it.
	 */
	handleMessage(socket: Socket, message: Record<string, unknown>): boolean {
		switch (message.type) {
			case 'pair':
				this.#pair(socket, message);
				return true;
			case 'list_sessions':
				if (this.#requirePairing(socket, message)) this.#listSessions(socket, message);
				return true;
			case 'design_request':
				if (this.#requirePairing(socket, message)) this.#submit(socket, message.request);
				return true;
			case 'design_request_cancel':
				if (this.#requirePairing(socket, message)) this.#cancel(message.requestId);
				return true;
			case 'design_request_reply':
				this.#relayReply(socket, message);
				return true;
			default:
				return false;
		}
	}

	/** Sends a request's state to every paired socket in its channel, such as the plugin panel. */
	reportState(request: DesignRequest, state: DesignRequestState, message: string): void {
		const status = JSON.stringify({ type: 'design_request_status', requestId: request.requestId, state, message, at: new Date().toISOString() });
		for (const socket of this.#dependencies.listChannelSockets(request.channel)) {
			if (this.#pairedSockets.has(socket) && socket.readyState === OPEN_READY_STATE) socket.send(status);
		}
		if (FINAL_STATES.has(state)) this.#requestsById.delete(request.requestId);
	}

	#pair(socket: Socket, message: Record<string, unknown>): void {
		const isPaired = isPairingCodeValid(message.code, this.#dependencies.pairingCode);
		if (isPaired) this.#pairedSockets.add(socket);
		else this.#pairedSockets.delete(socket);
		socket.send(JSON.stringify({ type: 'paired', ok: isPaired }));
	}

	#requirePairing(socket: Socket, message: Record<string, unknown>): boolean {
		if (this.#pairedSockets.has(socket)) return true;
		socket.send(JSON.stringify({ type: 'error', id: message.id, code: 'not_paired', message: 'Pair the plugin with the code `bun socket` printed first' }));
		return false;
	}

	#listSessions(socket: Socket, message: Record<string, unknown>): void {
		const { sessions } = this.#dependencies;
		const online = sessions.listOnlineSessions().map(({ identity, channel }) => ({
			id: identity.id,
			label: identity.label,
			channel,
			isClaudeSession: identity.isClaudeSession,
		}));
		const requestedIds = Array.isArray(message.sessionIds) ? message.sessionIds.filter((value) => typeof value === 'string') : [];
		const known = requestedIds.flatMap((sessionId) => {
			const session = sessions.getKnownSession(sessionId);
			return session ? [{ id: session.id, label: session.label, isClaudeSession: session.isClaudeSession, lastSeenAt: session.lastSeenAt }] : [];
		});
		socket.send(JSON.stringify({ type: 'sessions', id: message.id, online, known, isBackgroundEnabled: this.#dependencies.background !== undefined }));
	}

	#submit(socket: Socket, value: unknown): void {
		const channel = this.#dependencies.getChannelOf(socket);
		const submission = parseDesignRequestSubmission(value);
		if (submission.ok === false || channel === undefined || channel.length > MAX_CHANNEL_LENGTH) {
			const reason = submission.ok === false ? submission.error.message : channel === undefined ? 'Join a channel first' : 'The channel name is too long';
			socket.send(JSON.stringify({ type: 'design_request_status', requestId: readRequestId(value), state: 'failed', message: reason }));
			return;
		}
		if (this.#requestsById.has(submission.value.requestId)) {
			socket.send(JSON.stringify({ type: 'design_request_status', requestId: submission.value.requestId, state: 'failed', message: 'A request with this id is already open' }));
			return;
		}
		const request = toDesignRequest(submission.value, channel);
		if (submission.value.target.kind === 'session') this.#deliverToSession(request, submission.value.target.sessionId);
		else this.#runInBackground(request, submission.value.target.forkSessionId);
	}

	#deliverToSession(request: DesignRequest, sessionId: string): void {
		const session = this.#dependencies.sessions.findOnlineSession(sessionId, request.channel);
		if (session === undefined || session.socket.readyState !== OPEN_READY_STATE) {
			this.reportState(request, 'failed', 'That session is not connected any more; send the request to a background session instead');
			return;
		}
		this.#track({ request, sessionId: session.identity.id });
		session.socket.send(JSON.stringify({ type: 'design_request', request }));
		this.reportState(request, 'delivered', `Sent to ${session.identity.label}; it sees the request at its next tool call or prompt`);
	}

	#runInBackground(request: DesignRequest, forkSessionId: string | undefined): void {
		const { background, sessions } = this.#dependencies;
		if (background === undefined) {
			this.reportState(request, 'failed', 'Background sessions are turned off in this relay');
			return;
		}
		const forkSession = forkSessionId === undefined ? undefined : sessions.getKnownSession(forkSessionId);
		if (forkSessionId !== undefined && (forkSession === undefined || !forkSession.isClaudeSession)) {
			this.reportState(request, 'failed', 'That session cannot be forked; start a fresh background session instead');
			return;
		}
		this.#track({ request, sessionId: undefined });
		background.enqueue({ request, forkSession });
	}

	#cancel(requestId: unknown): void {
		if (typeof requestId !== 'string') return;
		this.#dependencies.background?.cancel(requestId);
	}

	#relayReply(socket: Socket, message: Record<string, unknown>): void {
		const tracked = typeof message.requestId === 'string' ? this.#requestsById.get(message.requestId) : undefined;
		// Only the session the request went to may answer it, from whichever socket it reconnected on.
		const replier = this.#dependencies.sessions.getOnlineSession(socket)?.identity;
		const isFromRecipient = tracked?.sessionId !== undefined && replier !== undefined && !replier.isBackground && replier.id === tracked.sessionId;
		if (tracked === undefined || !isFromRecipient || !isSessionReplyState(message.state)) return;
		const text = typeof message.message === 'string' ? message.message.slice(0, 8000) : '';
		this.reportState(tracked.request, message.state, text);
	}

	#track(tracked: TrackedRequest<Socket>): void {
		this.#requestsById.set(tracked.request.requestId, tracked);
		const surplus = this.#requestsById.size - MAX_TRACKED_REQUESTS;
		if (surplus <= 0) return;
		for (const requestId of [...this.#requestsById.keys()].slice(0, surplus)) this.#requestsById.delete(requestId);
	}
}

function toDesignRequest(submission: DesignRequestSubmission, channel: string): DesignRequest {
	return {
		requestId: submission.requestId,
		channel,
		text: submission.text,
		nodes: submission.nodes,
		context: submission.context,
		receivedAt: new Date().toISOString(),
	};
}

function readRequestId(value: unknown): string | undefined {
	if (typeof value !== 'object' || value === null || !('requestId' in value)) return undefined;
	return typeof value.requestId === 'string' ? value.requestId : undefined;
}
