import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { isSessionId, MAX_CHANNEL_LENGTH, type SessionIdentity } from '../design-requests/protocol.js';

/**
 * Reads the channel this Claude Code session last joined, so a restarted server
 * rejoins it and the relay can deliver design requests again without Claude
 * calling join_channel first.
 * @returns The channel name, or undefined when none is remembered or the identity is not a Claude Code session.
 */
export function readRememberedChannel(identity: SessionIdentity, environment: NodeJS.ProcessEnv = process.env): string | undefined {
	const memoryPath = getChannelMemoryPath(identity, environment);
	if (memoryPath === undefined) return undefined;
	try {
		const channel = readFileSync(memoryPath, 'utf8').trim();
		return channel !== '' && channel.length <= MAX_CHANNEL_LENGTH ? channel : undefined;
	} catch {
		return undefined;
	}
}

/**
 * Remembers the channel this Claude Code session joined. Failures are reported, not thrown:
 * the join itself already worked.
 * @returns False when the channel could not be saved.
 */
export function rememberChannel(identity: SessionIdentity, channel: string, environment: NodeJS.ProcessEnv = process.env): boolean {
	if (channel.trim() === '') throw new Error('channel is required');
	const memoryPath = getChannelMemoryPath(identity, environment);
	if (memoryPath === undefined) return false;
	try {
		mkdirSync(join(memoryPath, '..'), { recursive: true, mode: 0o700 });
		writeFileSync(memoryPath, channel, { mode: 0o600 });
		return true;
	} catch {
		return false;
	}
}

function getChannelMemoryPath(identity: SessionIdentity, environment: NodeJS.ProcessEnv): string | undefined {
	// Background runs are told their channel; only real sessions outlive a server restart.
	if (!identity.isClaudeSession || identity.isBackground || !isSessionId(identity.id)) return undefined;
	const stateDirectory = environment.TALK_TO_FIGMA_HOME ?? join(homedir(), '.talk-to-figma');
	// One file per session, so concurrent servers never write the same file.
	return join(stateDirectory, 'session-channels', identity.id);
}
