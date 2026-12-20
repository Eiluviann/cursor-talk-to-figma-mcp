import type { McpServer, RegisteredTool } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import type { z } from 'zod';
import {
	buildCommandCatalogEntry,
	getCommandCatalogEntrySignature,
	type CommandCatalogEntry,
	type CommandDefinition,
} from './command-catalog.js';
import { convertObjectSchemaToShape } from './json-schema-to-zod.js';

/** Sends one command to the Figma plugin and resolves with its result. */
export type SendCatalogCommand = (command: string, params: Record<string, unknown>, timeoutMs?: number) => Promise<unknown>;

/** What one catalog announcement changed. */
export type CatalogChangeSummary = {
	readonly added: readonly string[];
	readonly updated: readonly string[];
	readonly removed: readonly string[];
	/** Names the registry could not take, because a built-in tool already uses them. */
	readonly skipped: readonly string[];
};

type CatalogTool = {
	readonly registeredTool: RegisteredTool;
	readonly signature: string;
};

type CatalogToolHandler = (toolArguments: Record<string, unknown>) => Promise<CallToolResult>;

/**
 * Owns the MCP tools that mirror plugin commands. Tools start from the bundled
 * definitions and follow the catalog the plugin announces, so a plugin rebuilt
 * with new or changed commands shows up in the client without restarting the server.
 * Built-in tools registered elsewhere are never touched.
 */
export class CatalogToolRegistry {
	readonly #server: McpServer;
	readonly #sendCommand: SendCatalogCommand;
	readonly #toolsByName = new Map<string, CatalogTool>();

	constructor(server: McpServer, sendCommand: SendCatalogCommand) {
		this.#server = server;
		this.#sendCommand = sendCommand;
	}

	get toolNames(): string[] {
		return [...this.#toolsByName.keys()];
	}

	/**
	 * Registers tools from zod definitions, the form bundled with the server.
	 *
	 * @throws When a definition's name is already registered on the server.
	 */
	registerDefinitions(definitions: readonly CommandDefinition[]): void {
		for (const definition of definitions) {
			const registeredTool = this.#server.tool(
				definition.name,
				definition.description,
				definition.parameters,
				this.#createHandler(definition.name, definition.timeoutMs),
			);
			const signature = getCommandCatalogEntrySignature(buildCommandCatalogEntry(definition));
			this.#toolsByName.set(definition.name, { registeredTool, signature });
		}
	}

	/**
	 * Makes the registered tools match a catalog: adds new commands, updates changed
	 * ones and removes those the catalog no longer lists. The SDK notifies the client
	 * of each change with `notifications/tools/list_changed`.
	 */
	applyCatalog(entries: readonly CommandCatalogEntry[]): CatalogChangeSummary {
		const added: string[] = [];
		const updated: string[] = [];
		const skipped: string[] = [];
		for (const entry of entries) {
			const outcome = this.#applyEntry(entry);
			if (outcome === 'added') added.push(entry.name);
			if (outcome === 'updated') updated.push(entry.name);
			if (outcome === 'skipped') skipped.push(entry.name);
		}
		const announcedNames = new Set(entries.map((entry) => entry.name));
		const removed = this.toolNames.filter((toolName) => !announcedNames.has(toolName));
		for (const toolName of removed) this.#removeTool(toolName);
		return { added, updated, removed, skipped };
	}

	#applyEntry(entry: CommandCatalogEntry): 'added' | 'updated' | 'unchanged' | 'skipped' {
		const signature = getCommandCatalogEntrySignature(entry);
		const existingTool = this.#toolsByName.get(entry.name);
		if (existingTool?.signature === signature) return 'unchanged';
		const parameters = convertObjectSchemaToShape(entry.inputSchema);
		const handler = this.#createHandler(entry.name, entry.timeoutMs);
		if (existingTool !== undefined) {
			existingTool.registeredTool.update({ description: entry.description, paramsSchema: parameters, callback: handler });
			this.#toolsByName.set(entry.name, { registeredTool: existingTool.registeredTool, signature });
			return 'updated';
		}
		const registeredTool = this.#tryRegisterTool(entry.name, entry.description, parameters, handler);
		if (registeredTool === undefined) return 'skipped';
		this.#toolsByName.set(entry.name, { registeredTool, signature });
		return 'added';
	}

	#tryRegisterTool(
		toolName: string,
		description: string,
		parameters: z.ZodRawShape,
		handler: CatalogToolHandler,
	): RegisteredTool | undefined {
		try {
			return this.#server.tool(toolName, description, parameters, handler);
		} catch {
			// McpServer throws only for a name already taken, which here means a built-in tool.
			return undefined;
		}
	}

	#removeTool(toolName: string): void {
		this.#toolsByName.get(toolName)?.registeredTool.remove();
		this.#toolsByName.delete(toolName);
	}

	#createHandler(commandName: string, timeoutMs: number | undefined): CatalogToolHandler {
		return async (toolArguments) => {
			try {
				const result = await this.#sendCommand(commandName, toolArguments, timeoutMs);
				return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) ?? 'null' }] };
			} catch (error) {
				const message = error instanceof Error ? error.message : String(error);
				return { content: [{ type: 'text', text: `Error in ${commandName}: ${message}` }], isError: true };
			}
		};
	}
}
