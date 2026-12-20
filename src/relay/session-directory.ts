import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { isRecord, parseSessionIdentity, type SessionIdentity } from '../design-requests/protocol.js';

/** A session that has been seen, kept across relay restarts so an offline owner can still be forked. */
export type KnownSession = SessionIdentity & { readonly lastSeenAt: string };

export type OnlineSession<Socket> = {
	readonly socket: Socket;
	readonly identity: SessionIdentity;
	readonly channel: string;
};

const MAX_KNOWN_SESSIONS = 200;

/**
 * Tracks which MCP servers are connected, and remembers every session seen.
 * Holds sockets only as keys; it never sends.
 */
export class SessionDirectory<Socket extends object> {
	readonly #filePath: string | undefined;
	readonly #onlineBySocket = new Map<Socket, OnlineSession<Socket>>();
	readonly #knownById = new Map<string, KnownSession>();

	/** @param filePath Where known sessions persist; omit to keep them in memory only. */
	constructor(filePath?: string) {
		this.#filePath = filePath;
		for (const session of readKnownSessions(filePath)) this.#knownById.set(session.id, session);
	}

	/** Records a server that joined a channel, replacing what the socket had before. */
	registerServer(socket: Socket, identity: SessionIdentity, channel: string): void {
		this.#onlineBySocket.set(socket, { socket, identity, channel });
		// A fork acts under its owner's id; it must not replace the owner's record, whose cwd later forks start in.
		if (identity.isBackground && this.#knownById.has(identity.id)) return;
		// Background sessions are remembered too: nodes a fresh one makes belong to it, and can fork it later.
		this.#knownById.delete(identity.id);
		this.#knownById.set(identity.id, { ...identity, lastSeenAt: new Date().toISOString() });
		this.#pruneKnownSessions();
		this.#persist();
	}

	removeSocket(socket: Socket): void {
		this.#onlineBySocket.delete(socket);
	}

	getOnlineSession(socket: Socket): OnlineSession<Socket> | undefined {
		return this.#onlineBySocket.get(socket);
	}

	/**
	 * Finds the connected server of a session, preferring one in the given channel.
	 * Background servers are skipped: a request for a session goes to the session the user sees.
	 */
	findOnlineSession(sessionId: string, preferredChannel: string): OnlineSession<Socket> | undefined {
		const candidates = this.listOnlineSessions().filter((session) => session.identity.id === sessionId);
		return candidates.find((session) => session.channel === preferredChannel) ?? candidates[0];
	}

	/** Every connected server that is not a background session's. */
	listOnlineSessions(): OnlineSession<Socket>[] {
		return [...this.#onlineBySocket.values()].filter((session) => !session.identity.isBackground);
	}

	getKnownSession(sessionId: string): KnownSession | undefined {
		return this.#knownById.get(sessionId);
	}

	#pruneKnownSessions(): void {
		// Map order is insertion order, and registerServer re-inserts, so the first entries are the least recent.
		const surplus = this.#knownById.size - MAX_KNOWN_SESSIONS;
		if (surplus <= 0) return;
		const oldestIds = [...this.#knownById.keys()].slice(0, surplus);
		for (const sessionId of oldestIds) this.#knownById.delete(sessionId);
	}

	#persist(): void {
		if (this.#filePath === undefined) return;
		try {
			mkdirSync(dirname(this.#filePath), { recursive: true, mode: 0o700 });
			const temporaryPath = `${this.#filePath}.tmp`;
			writeFileSync(temporaryPath, JSON.stringify([...this.#knownById.values()], undefined, '\t'), { mode: 0o600 });
			renameSync(temporaryPath, this.#filePath);
		} catch (error) {
			console.error(`Could not save known sessions: ${error instanceof Error ? error.message : String(error)}`);
		}
	}
}

function readKnownSessions(filePath: string | undefined): KnownSession[] {
	if (filePath === undefined) return [];
	let parsed: unknown;
	try {
		parsed = JSON.parse(readFileSync(filePath, 'utf8'));
	} catch {
		return [];
	}
	if (!Array.isArray(parsed)) return [];
	return parsed.flatMap((entry) => {
		const identity = parseSessionIdentity(entry);
		if (identity === undefined || !isRecord(entry) || typeof entry.lastSeenAt !== 'string') return [];
		return [{ ...identity, lastSeenAt: entry.lastSeenAt }];
	});
}
