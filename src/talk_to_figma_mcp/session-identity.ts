import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, join } from 'node:path';
import { isSessionId, type SessionIdentity } from '../design-requests/protocol.js';

/**
 * Works out which session this server stands for. TALK_TO_FIGMA_OWNER_ID wins
 * (background sessions act for the session they forked), then the Claude Code
 * session id, then a random id that lasts as long as the process.
 * @returns The identity this server stamps on the nodes it makes.
 */
export function resolveSessionIdentity(environment: NodeJS.ProcessEnv = process.env, workingDirectory: string = process.cwd()): SessionIdentity {
	const cwd = environment.CLAUDE_PROJECT_DIR ?? workingDirectory;
	// The relay only accepts UUIDs, so an id of another shape is ignored rather than sent.
	const explicitId = readSessionId(environment.TALK_TO_FIGMA_OWNER_ID);
	const claudeSessionId = readSessionId(environment.CLAUDE_CODE_SESSION_ID);
	const id = explicitId ?? claudeSessionId ?? randomUUID();
	const isClaudeSession = explicitId === undefined ? claudeSessionId !== undefined : environment.TALK_TO_FIGMA_OWNER_IS_CLAUDE_SESSION === '1';
	const label = nonEmpty(environment.TALK_TO_FIGMA_OWNER_LABEL) ?? `${basename(cwd) || cwd} (${id.slice(0, 8)})`;
	return { id, label, cwd, isClaudeSession, isBackground: environment.TALK_TO_FIGMA_BACKGROUND === '1' };
}

/**
 * Reads the relay's pairing code, which proves to the relay that this server runs as the user.
 * @returns The code, or undefined when the relay has not written one yet.
 */
export function readRelayPairingCode(environment: NodeJS.ProcessEnv = process.env): string | undefined {
	const stateDirectory = environment.TALK_TO_FIGMA_HOME ?? join(homedir(), '.talk-to-figma');
	try {
		return nonEmpty(readFileSync(join(stateDirectory, 'pairing-code'), 'utf8'));
	} catch {
		return undefined;
	}
}

function readSessionId(value: string | undefined): string | undefined {
	const trimmed = nonEmpty(value);
	return isSessionId(trimmed) ? trimmed : undefined;
}

function nonEmpty(value: string | undefined): string | undefined {
	const trimmed = value?.trim();
	return trimmed ? trimmed : undefined;
}
