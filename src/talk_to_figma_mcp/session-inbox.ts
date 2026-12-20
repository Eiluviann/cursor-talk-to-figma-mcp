import { createConnection } from 'node:net';
import type { Result } from '../design-requests/protocol.js';

export type SessionInboxAddress = {
	readonly socketPath: string;
	readonly token: string | undefined;
};

const INBOX_TIMEOUT_MS = 5000;

/**
 * Finds the inbox socket Claude Code gives its child processes, through which
 * they can start a turn in the session even while it is idle.
 * @returns Undefined when the server does not run under a Claude Code session with messaging on.
 */
export function resolveSessionInboxAddress(env: NodeJS.ProcessEnv): SessionInboxAddress | undefined {
	const socketPath = env.CLAUDE_CODE_MESSAGING_SOCKET?.trim();
	if (socketPath === undefined || socketPath === '') return undefined;
	const token = env.CLAUDE_CODE_MESSAGING_TOKEN?.trim();
	return { socketPath, token: token === '' ? undefined : token };
}

/**
 * Posts one plain-text message into the session's inbox. An idle session starts
 * a turn with it; a busy one reads it between tool calls.
 * @returns An error result when the socket cannot be reached or closes early.
 */
export function postToSessionInbox(address: SessionInboxAddress, text: string): Promise<Result<void>> {
	if (text.trim() === '') throw new Error('text is required');
	const lines = [
		...(address.token === undefined ? [] : [{ type: 'auth', token: address.token }]),
		{ type: 'user', message: { role: 'user', content: text } },
	];
	const payload = lines.map((line) => `${JSON.stringify(line)}\n`).join('');
	return new Promise((resolve) => {
		const socket = createConnection(address.socketPath);
		const finish = (result: Result<void>): void => {
			socket.destroy();
			resolve(result);
		};
		socket.setTimeout(INBOX_TIMEOUT_MS, () => finish({ ok: false, error: new Error('Timed out writing to the session inbox') }));
		socket.once('error', (error) => finish({ ok: false, error }));
		socket.once('connect', () => {
			socket.end(payload, () => finish({ ok: true, value: undefined }));
		});
	});
}
