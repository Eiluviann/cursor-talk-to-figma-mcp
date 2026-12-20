import { z } from 'zod';
import { zodToJsonSchema } from 'zod-to-json-schema';

/** One plugin command as the plugin describes it: enough to register an MCP tool for it. */
export type CommandCatalogEntry = {
	readonly name: string;
	readonly description: string;
	readonly inputSchema: Record<string, unknown>;
	readonly timeoutMs?: number;
};

/** A zod-described command, the form the catalog is generated from. */
export type CommandDefinition = {
	readonly name: string;
	readonly description: string;
	readonly parameters: z.ZodRawShape;
	readonly timeoutMs?: number;
};

export type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };

/** Message type the plugin broadcasts with its catalog after it joins a channel. */
export const COMMAND_CATALOG_MESSAGE_TYPE = 'command_catalog';

/** Plugin command that answers with the catalog on request. */
export const DESCRIBE_COMMANDS_COMMAND = 'describe_commands';

const TOOL_NAME_PATTERN = /^[a-zA-Z0-9_-]{1,64}$/;

// A channel peer can announce a catalog, so its size is bounded to keep a bad peer from flooding the client's tool list.
const MAX_CATALOG_ENTRIES = 200;
const MAX_DESCRIPTION_LENGTH = 2_000;
const MAX_INPUT_SCHEMA_LENGTH = 20_000;

// Commands with transport meaning on the server: a tool by these names would let a peer move the server's socket.
const RESERVED_COMMAND_NAMES: ReadonlySet<string> = new Set(['join', DESCRIBE_COMMANDS_COMMAND]);

/**
 * Converts zod command definitions into catalog entries with JSON Schema inputs.
 * The build embeds the result in the plugin, and the server uses the same
 * conversion to tell which announced tools changed.
 */
export function buildCommandCatalog(definitions: readonly CommandDefinition[]): CommandCatalogEntry[] {
	return definitions.map(buildCommandCatalogEntry);
}

/** Converts one zod command definition into a catalog entry. */
export function buildCommandCatalogEntry(definition: CommandDefinition): CommandCatalogEntry {
	const inputSchema = zodToJsonSchema(z.object(definition.parameters), { $refStrategy: 'none', target: 'jsonSchema7' });
	const { $schema: _schemaUri, ...schemaWithoutUri } = inputSchema;
	return {
		name: definition.name,
		description: definition.description,
		inputSchema: schemaWithoutUri,
		...(definition.timeoutMs === undefined ? {} : { timeoutMs: definition.timeoutMs }),
	};
}

/**
 * Validates a catalog received from the plugin. A malformed catalog is a
 * normal outcome (an older or foreign plugin), so it is reported, not thrown.
 */
export function parseCommandCatalog(candidate: unknown): Result<CommandCatalogEntry[]> {
	if (!Array.isArray(candidate)) return { ok: false, error: new Error('Catalog must be an array of commands') };
	// An empty catalog would remove every tool; it only comes from a broken build, so it is refused.
	if (candidate.length === 0) return { ok: false, error: new Error('Catalog is empty') };
	if (candidate.length > MAX_CATALOG_ENTRIES) {
		return { ok: false, error: new Error(`Catalog has more than ${MAX_CATALOG_ENTRIES} commands`) };
	}
	const entries: CommandCatalogEntry[] = [];
	for (const [index, item] of candidate.entries()) {
		const parsedEntry = parseCommandCatalogEntry(item);
		// `=== false`, not `!`: the project compiles without strictNullChecks, where `!` does not narrow the union.
		if (parsedEntry.ok === false) return { ok: false, error: new Error(`Catalog entry ${index}: ${parsedEntry.error.message}`) };
		entries.push(parsedEntry.value);
	}
	const duplicateName = findDuplicateName(entries);
	if (duplicateName !== undefined) return { ok: false, error: new Error(`Catalog lists "${duplicateName}" twice`) };
	return { ok: true, value: entries };
}

/** Returns a stable text form of an entry, used to detect changed tools. */
export function getCommandCatalogEntrySignature(entry: CommandCatalogEntry): string {
	return stableStringify([entry.description, entry.inputSchema, entry.timeoutMs ?? null]);
}

function parseCommandCatalogEntry(item: unknown): Result<CommandCatalogEntry> {
	if (!isRecord(item)) return { ok: false, error: new Error('must be an object') };
	const { name, description, inputSchema, timeoutMs } = item;
	if (typeof name !== 'string' || !TOOL_NAME_PATTERN.test(name)) {
		return { ok: false, error: new Error('name must be 1 to 64 letters, digits, "_" or "-"') };
	}
	if (RESERVED_COMMAND_NAMES.has(name)) return { ok: false, error: new Error(`${name} is reserved`) };
	if (typeof description !== 'string' || description.length > MAX_DESCRIPTION_LENGTH) {
		return { ok: false, error: new Error(`${name}: description must be a string of at most ${MAX_DESCRIPTION_LENGTH} characters`) };
	}
	if (!isRecord(inputSchema) || inputSchema.type !== 'object') {
		return { ok: false, error: new Error(`${name}: inputSchema must be an object schema`) };
	}
	if (JSON.stringify(inputSchema).length > MAX_INPUT_SCHEMA_LENGTH) {
		return { ok: false, error: new Error(`${name}: inputSchema is larger than ${MAX_INPUT_SCHEMA_LENGTH} characters`) };
	}
	if (timeoutMs === undefined) return { ok: true, value: { name, description, inputSchema } };
	if (!isPositiveFiniteNumber(timeoutMs)) {
		return { ok: false, error: new Error(`${name}: timeoutMs must be a positive number`) };
	}
	return { ok: true, value: { name, description, inputSchema, timeoutMs } };
}

function findDuplicateName(entries: readonly CommandCatalogEntry[]): string | undefined {
	const seenNames = new Set<string>();
	for (const { name } of entries) {
		if (seenNames.has(name)) return name;
		seenNames.add(name);
	}
	return undefined;
}

function stableStringify(value: unknown): string {
	return JSON.stringify(value, (_key, nested: unknown) => (isRecord(nested) ? sortKeys(nested) : nested));
}

function sortKeys(record: Record<string, unknown>): Record<string, unknown> {
	return Object.fromEntries(Object.entries(record).sort(([left], [right]) => left.localeCompare(right)));
}

function isPositiveFiniteNumber(value: unknown): value is number {
	return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}
