import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BackgroundSessionQueue, type BackgroundSessionConfig } from './background-session.js';
import { DesignRequestRouter, type RelaySocket } from './design-request-router.js';
import { loadOrCreatePairingCode } from './pairing-code.js';
import { SessionDirectory } from './session-directory.js';

export type RelayDesignRequests<Socket extends RelaySocket> = {
	readonly router: DesignRequestRouter<Socket>;
	readonly pairingCode: string;
	readonly pairingCodePath: string;
	readonly isBackgroundEnabled: boolean;
};

const DEFAULT_BACKGROUND_TIMEOUT_MS = 15 * 60 * 1000;

/**
 * Builds the design-request router from the environment:
 * TALK_TO_FIGMA_HOME (state folder, default ~/.talk-to-figma),
 * TALK_TO_FIGMA_BACKGROUND_SESSIONS=off, TALK_TO_FIGMA_CLAUDE_BIN,
 * TALK_TO_FIGMA_SERVER_SCRIPT, TALK_TO_FIGMA_BACKGROUND_CWD and
 * TALK_TO_FIGMA_BACKGROUND_TIMEOUT_MS.
 */
export function createRelayDesignRequests<Socket extends RelaySocket>(
	getChannelOf: (socket: Socket) => string | undefined,
	listChannelSockets: (channel: string) => Iterable<Socket>,
	environment: NodeJS.ProcessEnv = process.env,
): RelayDesignRequests<Socket> {
	const stateDirectory = environment.TALK_TO_FIGMA_HOME ?? join(homedir(), '.talk-to-figma');
	const pairingCodePath = join(stateDirectory, 'pairing-code');
	const pairingCode = loadOrCreatePairingCode(pairingCodePath);
	const sessions = new SessionDirectory<Socket>(join(stateDirectory, 'sessions.json'));
	const isBackgroundEnabled = environment.TALK_TO_FIGMA_BACKGROUND_SESSIONS !== 'off';
	// The queue reports through the router, which exists only once the queue does.
	let router: DesignRequestRouter<Socket> | undefined;
	const background = isBackgroundEnabled
		? new BackgroundSessionQueue(readBackgroundConfig(environment), (request, state, message) => router?.reportState(request, state, message))
		: undefined;
	// A run left behind by the relay would keep working on the file with nobody to report to.
	// Bun skips exit handlers when a signal kills the process, so the signals stop the run themselves.
	process.once('exit', () => background?.stopRunningNow());
	for (const [signal, exitCode] of [['SIGINT', 130], ['SIGTERM', 143]] as const) {
		process.once(signal, () => {
			background?.stopRunningNow();
			process.exit(exitCode);
		});
	}
	router = new DesignRequestRouter<Socket>({ pairingCode, sessions, background, getChannelOf, listChannelSockets });
	return { router, pairingCode, pairingCodePath, isBackgroundEnabled };
}

function readBackgroundConfig(environment: NodeJS.ProcessEnv): BackgroundSessionConfig {
	const relayDirectory = dirname(fileURLToPath(import.meta.url));
	const serverScript = environment.TALK_TO_FIGMA_SERVER_SCRIPT ?? join(relayDirectory, '..', '..', 'dist', 'server.js');
	const timeoutMs = Number(environment.TALK_TO_FIGMA_BACKGROUND_TIMEOUT_MS);
	return {
		claudeCommand: environment.TALK_TO_FIGMA_CLAUDE_BIN ?? 'claude',
		serverCommand: [process.execPath, serverScript],
		timeoutMs: Number.isFinite(timeoutMs) && timeoutMs > 0 ? timeoutMs : DEFAULT_BACKGROUND_TIMEOUT_MS,
		defaultCwd: environment.TALK_TO_FIGMA_BACKGROUND_CWD ?? process.cwd(),
	};
}
