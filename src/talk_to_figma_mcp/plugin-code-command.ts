import { readFile, realpath, stat } from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import { delimiter, extname, isAbsolute, relative, sep } from 'node:path';
import { Script } from 'node:vm';
import type { CommandHooks } from './catalog-tool-registry.js';

type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };

type PluginSession = { id: string; startedAt: string };

// Kept well under the relay's 16 MB message limit, since JSON escaping can grow the text.
const MAX_ARGS_FILES_BYTES = 4 * 1024 * 1024;
const ARGS_ROOTS_ENVIRONMENT_VARIABLE = 'TALK_TO_FIGMA_ARGS_ROOTS';
const SYNTAX_CHECK_FILENAME = 'plugin-code.js';

/**
 * Hooks for `execute_plugin_code`: checks the code's syntax locally so errors carry
 * a line and column, loads `argsFiles` into `args`, and reports plugin restarts.
 *
 * @returns Fresh hooks with their own memory of the last plugin session seen.
 */
export function createExecutePluginCodeHooks(): CommandHooks {
	let lastSessionId: string | undefined;
	return {
		async prepare(toolArguments) {
			const syntaxError = findSyntaxError(toolArguments.code);
			if (syntaxError !== undefined) return { ok: false, error: new Error(syntaxError) };
			return loadArgsFiles(toolArguments);
		},
		finish(result) {
			const session = readPluginSession(result);
			if (session === undefined || typeof result !== 'object' || result === null) return result;
			const isRestarted = lastSessionId !== undefined && lastSessionId !== session.id;
			lastSessionId = session.id;
			return { ...result, plugin: { ...session, restartedSinceLastCall: isRestarted } };
		},
	};
}

/**
 * Compiles the code as the plugin will, without running it, and describes the first
 * syntax error with its position and the lines around it.
 *
 * @returns The description, or `undefined` when the code compiles or is not a string.
 */
export function findSyntaxError(code: unknown): string | undefined {
	if (typeof code !== 'string') return undefined;
	try {
		// The wrapper's first line is offset away, so positions match the caller's code.
		new Script(`(async function (figma, args, state) {\n${code}\n})`, { filename: SYNTAX_CHECK_FILENAME, lineOffset: -1 });
		return undefined;
	} catch (error) {
		if (!(error instanceof SyntaxError)) return undefined;
		return describeSyntaxError(error, code);
	}
}

async function loadArgsFiles(toolArguments: Record<string, unknown>): Promise<Result<Record<string, unknown>>> {
	const { argsFiles, ...forwardedArguments } = toolArguments;
	if (argsFiles === undefined) return { ok: true, value: forwardedArguments };
	if (!isPlainObject(argsFiles)) return { ok: false, error: new Error('argsFiles must map names to file paths') };
	const baseArgs = forwardedArguments.args ?? {};
	if (!isPlainObject(baseArgs)) return { ok: false, error: new Error('args must be an object when argsFiles is given') };
	const loadedEntries = await loadFileEntries(argsFiles);
	if (loadedEntries.ok === false) return loadedEntries;
	return { ok: true, value: { ...forwardedArguments, args: { ...baseArgs, ...Object.fromEntries(loadedEntries.value) } } };
}

async function loadFileEntries(argsFiles: Record<string, unknown>): Promise<Result<Array<[string, unknown]>>> {
	const entries: Array<[string, unknown]> = [];
	let totalBytes = 0;
	for (const [argumentName, filePath] of Object.entries(argsFiles)) {
		if (typeof filePath !== 'string' || !isAbsolute(filePath)) {
			return { ok: false, error: new Error(`argsFiles.${argumentName} must be an absolute file path`) };
		}
		const loaded = await loadArgsFile(filePath);
		if (loaded.ok === false) return { ok: false, error: new Error(`argsFiles.${argumentName}: ${loaded.error.message}`) };
		totalBytes += loaded.value.byteLength;
		if (totalBytes > MAX_ARGS_FILES_BYTES) {
			return { ok: false, error: new Error(`argsFiles total more than ${MAX_ARGS_FILES_BYTES} bytes`) };
		}
		entries.push([argumentName, loaded.value.content]);
	}
	return { ok: true, value: entries };
}

async function loadArgsFile(filePath: string): Promise<Result<{ content: unknown; byteLength: number }>> {
	try {
		// The server is not sandboxed like the agent, so it reads only from allowed folders.
		const resolvedPath = await realpath(filePath);
		const allowedRoots = await getAllowedArgsRoots();
		if (!allowedRoots.some((root) => isInside(root, resolvedPath))) {
			return {
				ok: false,
				error: new Error(`not inside an allowed folder (${allowedRoots.join(', ')}); set ${ARGS_ROOTS_ENVIRONMENT_VARIABLE} to allow others`),
			};
		}
		const fileStats = await stat(resolvedPath);
		// Devices and pipes report size 0 and could stream forever.
		if (!fileStats.isFile()) return { ok: false, error: new Error('not a regular file') };
		if (fileStats.size > MAX_ARGS_FILES_BYTES) return { ok: false, error: new Error('file is too large') };
		const text = await readFile(resolvedPath, 'utf8');
		const content = extname(filePath).toLowerCase() === '.json' ? JSON.parse(text) : text;
		return { ok: true, value: { content, byteLength: fileStats.size } };
	} catch (error) {
		return { ok: false, error: error instanceof Error ? error : new Error(String(error)) };
	}
}

async function getAllowedArgsRoots(): Promise<string[]> {
	const configuredRoots = process.env[ARGS_ROOTS_ENVIRONMENT_VARIABLE]?.split(delimiter).filter(Boolean);
	const candidateRoots = configuredRoots?.length ? configuredRoots : [process.cwd(), tmpdir(), '/tmp'];
	const resolvedRoots = await Promise.all(candidateRoots.map((root) => realpath(root).catch(() => undefined)));
	const homeFolder = await realpath(homedir()).catch(() => homedir());
	// Some clients start the server in / or the home folder, which as a root would allow every secret on disk.
	const safeRoots = resolvedRoots.filter(
		(root): root is string => root !== undefined && root !== sep && !isInside(root, homeFolder),
	);
	return [...new Set(safeRoots)];
}

function isInside(root: string, candidatePath: string): boolean {
	const relativePath = relative(root, candidatePath);
	const isOutside = relativePath === '..' || relativePath.startsWith(`..${sep}`) || isAbsolute(relativePath);
	return !isOutside;
}

function describeSyntaxError(error: SyntaxError, code: string): string {
	// Node puts "file:line", the source line and a caret line ahead of the message in the stack.
	const stackLines = (error.stack ?? '').split('\n');
	const locationMatch = new RegExp(`^${SYNTAX_CHECK_FILENAME}:(\\d+)$`).exec(stackLines[0] ?? '');
	const lineNumber = locationMatch?.[1] === undefined ? Number.NaN : Number(locationMatch[1]);
	if (!Number.isInteger(lineNumber)) return `SyntaxError: ${error.message}`;
	const caretLine = stackLines[2] ?? '';
	const caretIndex = caretLine.indexOf('^');
	const columnNumber = caretIndex === -1 ? undefined : caretIndex + 1;
	const position = columnNumber === undefined ? `line ${lineNumber}` : `line ${lineNumber}, column ${columnNumber}`;
	return `SyntaxError: ${error.message} at ${position}\n${formatCodeExcerpt(code, lineNumber, columnNumber)}`;
}

function formatCodeExcerpt(code: string, lineNumber: number, columnNumber: number | undefined): string {
	const codeLines = code.split('\n');
	const firstLine = Math.max(1, lineNumber - 2);
	const lastLine = Math.min(codeLines.length, lineNumber + 1);
	const gutterWidth = String(lastLine).length;
	const excerpt: string[] = [];
	for (let currentLine = firstLine; currentLine <= lastLine; currentLine++) {
		const marker = currentLine === lineNumber ? '>' : ' ';
		excerpt.push(`${marker} ${String(currentLine).padStart(gutterWidth)} | ${codeLines[currentLine - 1] ?? ''}`);
		if (currentLine === lineNumber && columnNumber !== undefined) {
			excerpt.push(`  ${' '.repeat(gutterWidth)} | ${' '.repeat(columnNumber - 1)}^`);
		}
	}
	return excerpt.join('\n');
}

function readPluginSession(result: unknown): PluginSession | undefined {
	if (!isPlainObject(result) || !isPlainObject(result.plugin)) return undefined;
	const { id, startedAt } = result.plugin;
	if (typeof id !== 'string' || typeof startedAt !== 'string') return undefined;
	return { id, startedAt };
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}
