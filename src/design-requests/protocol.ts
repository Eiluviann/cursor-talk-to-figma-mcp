/** Who made a node: one MCP server process, standing for one Claude Code session. */
export type SessionIdentity = {
	readonly id: string;
	readonly label: string;
	readonly cwd: string;
	/** True when id is a Claude Code session id, so a background session can fork it. */
	readonly isClaudeSession: boolean;
	/** True for a server that a background session started; requests are never routed to it. */
	readonly isBackground: boolean;
};

export type DesignRequestNode = {
	readonly id: string;
	readonly name: string;
	readonly type: string;
};

export type DesignRequestContext = {
	readonly fileName: string;
	readonly pageId: string;
	readonly pageName: string;
};

export type DesignRequestTarget =
	| { readonly kind: 'session'; readonly sessionId: string }
	| { readonly kind: 'background'; readonly forkSessionId?: string };

/** What the plugin panel sends: a prompt about the selected nodes. */
export type DesignRequestSubmission = {
	readonly requestId: string;
	readonly target: DesignRequestTarget;
	readonly text: string;
	readonly nodes: readonly DesignRequestNode[];
	readonly context: DesignRequestContext;
};

/** What the relay hands to a session's server. */
export type DesignRequest = {
	readonly requestId: string;
	readonly channel: string;
	readonly text: string;
	readonly nodes: readonly DesignRequestNode[];
	readonly context: DesignRequestContext;
	readonly receivedAt: string;
};

export type DesignRequestState = 'delivered' | 'queued' | 'running' | 'picked_up' | 'working' | 'question' | 'done' | 'failed' | 'cancelled';

/** States a session's server may report back; the relay sets the others itself. */
export const SESSION_REPLY_STATES = ['picked_up', 'working', 'question', 'done', 'failed'] as const;

export type SessionReplyState = (typeof SESSION_REPLY_STATES)[number];

export type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };

export const MAX_REQUEST_TEXT_LENGTH = 8000;
export const MAX_REQUEST_NODES = 100;
const MAX_ID_LENGTH = 200;
/** The longest channel name a request may carry. */
export const MAX_CHANNEL_LENGTH = MAX_ID_LENGTH;
/** Claude Code session ids are UUIDs; anything else could smuggle options into a `claude` command line. */
const SESSION_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX_NAME_LENGTH = 500;

/**
 * Checks a submission from the plugin panel.
 * @returns The submission, or an error naming the first field that is wrong.
 */
export function parseDesignRequestSubmission(value: unknown): Result<DesignRequestSubmission> {
	if (!isRecord(value)) return failure('The request is not an object');
	const requestId = readBoundedString(value.requestId, MAX_ID_LENGTH);
	if (requestId === undefined) return failure('requestId is missing');
	const text = typeof value.text === 'string' ? value.text.trim() : '';
	if (text.length === 0) return failure('The prompt is empty');
	if (text.length > MAX_REQUEST_TEXT_LENGTH) return failure(`The prompt is longer than ${MAX_REQUEST_TEXT_LENGTH} characters`);
	const target = parseTarget(value.target);
	if (target === undefined) return failure('target must be a session or a background session');
	const nodes = parseNodes(value.nodes);
	if (nodes === undefined) return failure(`nodes must list at most ${MAX_REQUEST_NODES} nodes with an id, name and type`);
	return { ok: true, value: { requestId, target, text, nodes, context: parseContext(value.context) } };
}

/**
 * Checks a design request that arrived from the relay.
 * @returns The request, or an error when a field is missing.
 */
export function parseDesignRequest(value: unknown): Result<DesignRequest> {
	if (!isRecord(value)) return failure('The request is not an object');
	const requestId = readBoundedString(value.requestId, MAX_ID_LENGTH);
	const channel = readBoundedString(value.channel, MAX_ID_LENGTH);
	const text = readBoundedString(value.text, MAX_REQUEST_TEXT_LENGTH);
	const receivedAt = readBoundedString(value.receivedAt, MAX_ID_LENGTH);
	const nodes = parseNodes(value.nodes);
	if (requestId === undefined || channel === undefined || text === undefined || receivedAt === undefined || nodes === undefined) {
		return failure('The request is missing requestId, channel, text, nodes or receivedAt');
	}
	return { ok: true, value: { requestId, channel, text, nodes, context: parseContext(value.context), receivedAt } };
}

/**
 * Checks the identity a server sends when it joins a channel.
 * @returns The identity, or undefined when it is missing or malformed.
 */
export function parseSessionIdentity(value: unknown): SessionIdentity | undefined {
	if (!isRecord(value)) return undefined;
	const id = readBoundedString(value.id, MAX_ID_LENGTH);
	const label = readBoundedString(value.label, MAX_NAME_LENGTH);
	const cwd = readBoundedString(value.cwd, 4096);
	if (id === undefined || !isSessionId(id) || label === undefined || cwd === undefined) return undefined;
	return { id, label, cwd, isClaudeSession: value.isClaudeSession === true, isBackground: value.isBackground === true };
}

/** True for a session id in the UUID form Claude Code uses. */
export function isSessionId(value: unknown): value is string {
	return typeof value === 'string' && SESSION_ID_PATTERN.test(value);
}

/** Narrows a value to one of the states a session's server may report. */
export function isSessionReplyState(value: unknown): value is SessionReplyState {
	return SESSION_REPLY_STATES.some((state) => state === value);
}

/** True for a plain object, so its fields can be read. */
export function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseTarget(value: unknown): DesignRequestTarget | undefined {
	if (!isRecord(value)) return undefined;
	if (value.kind === 'session') {
		const sessionId = readBoundedString(value.sessionId, MAX_ID_LENGTH);
		return sessionId === undefined ? undefined : { kind: 'session', sessionId };
	}
	if (value.kind !== 'background') return undefined;
	if (value.forkSessionId === undefined) return { kind: 'background' };
	const forkSessionId = readBoundedString(value.forkSessionId, MAX_ID_LENGTH);
	return forkSessionId === undefined ? undefined : { kind: 'background', forkSessionId };
}

function parseNodes(value: unknown): DesignRequestNode[] | undefined {
	if (!Array.isArray(value) || value.length > MAX_REQUEST_NODES) return undefined;
	const nodes: DesignRequestNode[] = [];
	for (const entry of value) {
		if (!isRecord(entry)) return undefined;
		const id = readBoundedString(entry.id, MAX_ID_LENGTH);
		if (id === undefined) return undefined;
		nodes.push({ id, name: readBoundedString(entry.name, MAX_NAME_LENGTH) ?? '', type: readBoundedString(entry.type, MAX_ID_LENGTH) ?? '' });
	}
	return nodes;
}

function parseContext(value: unknown): DesignRequestContext {
	const record = isRecord(value) ? value : {};
	return {
		fileName: readBoundedString(record.fileName, MAX_NAME_LENGTH) ?? '',
		pageId: readBoundedString(record.pageId, MAX_ID_LENGTH) ?? '',
		pageName: readBoundedString(record.pageName, MAX_NAME_LENGTH) ?? '',
	};
}

function readBoundedString(value: unknown, maxLength: number): string | undefined {
	if (typeof value !== 'string' || value.length === 0 || value.length > maxLength) return undefined;
	return value;
}

function failure(message: string): { ok: false; error: Error } {
	return { ok: false, error: new Error(message) };
}
