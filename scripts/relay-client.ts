type PendingCommand = { resolve: (value: unknown) => void; reject: (error: Error) => void };

export type RelayClient = {
	sendCommand: (command: string, params: Record<string, unknown>) => Promise<unknown>;
	close: () => void;
};

const DEFAULT_RELAY_URL = 'ws://127.0.0.1:3055';
const COMMAND_TIMEOUT_MS = 30_000;
const JOIN_SETTLE_MS = 300;

/**
 * Joins a relay channel and sends plugin commands over it, the same way the MCP server does.
 *
 * @param channel Channel shown in the Figma plugin window.
 * @param relayUrl Relay WebSocket URL.
 * @throws When the relay cannot be reached.
 */
export async function connectToRelay(channel: string, relayUrl = DEFAULT_RELAY_URL): Promise<RelayClient> {
	const socket = await openRelaySocket(relayUrl);
	const pendingCommands = new Map<string, PendingCommand>();
	socket.addEventListener('message', (event) => resolvePendingCommand(pendingCommands, String(event.data)));
	socket.send(JSON.stringify({ type: 'join', channel }));
	await new Promise((resolve) => setTimeout(resolve, JOIN_SETTLE_MS));

	function sendCommand(command: string, params: Record<string, unknown>): Promise<unknown> {
		const id = crypto.randomUUID();
		return new Promise((resolve, reject) => {
			const timeout = setTimeout(() => {
				pendingCommands.delete(id);
				reject(new Error(`${command} timed out`));
			}, COMMAND_TIMEOUT_MS);
			pendingCommands.set(id, {
				resolve: (value) => {
					clearTimeout(timeout);
					resolve(value);
				},
				reject: (error) => {
					clearTimeout(timeout);
					reject(error);
				},
			});
			socket.send(JSON.stringify({ id, type: 'message', channel, message: { id, command, params: { ...params, commandId: id } } }));
		});
	}

	return { sendCommand, close: () => socket.close() };
}

/**
 * Reads a string property from a command result.
 *
 * @throws When the result has no such property.
 */
export function readProperty(value: unknown, key: string): string {
	if (!isRecord(value) || value[key] === undefined) throw new Error(`Missing ${key} in ${JSON.stringify(value)}`);
	return String(value[key]);
}

export function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null;
}

function resolvePendingCommand(pendingCommands: Map<string, PendingCommand>, rawMessage: string): void {
	const parsed: unknown = JSON.parse(rawMessage);
	if (!isRecord(parsed) || !isRecord(parsed.message)) return;
	const { id, result, error } = parsed.message;
	if (typeof id !== 'string') return;
	const pending = pendingCommands.get(id);
	if (pending === undefined || !('result' in parsed.message || 'error' in parsed.message)) return;
	pendingCommands.delete(id);
	if (typeof error === 'string') pending.reject(new Error(error));
	else pending.resolve(result);
}

function openRelaySocket(url: string): Promise<WebSocket> {
	return new Promise((resolve, reject) => {
		const relaySocket = new WebSocket(url);
		relaySocket.addEventListener('open', () => resolve(relaySocket));
		relaySocket.addEventListener('error', () => reject(new Error(`Cannot reach the relay at ${url}`)));
	});
}
