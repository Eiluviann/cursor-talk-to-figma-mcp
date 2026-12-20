import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transform } from 'esbuild';
import { buildCommandCatalog } from '../src/talk_to_figma_mcp/command-catalog.js';
import { EXTENDED_TOOL_DEFINITIONS } from '../src/talk_to_figma_mcp/extended-tools.js';

const PLUGIN_DIRECTORY = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'cursor_mcp_plugin');
const PLUGIN_SOURCE_FILES = ['code.js', 'extended-commands.js', 'ownership.js'];
const PLUGIN_OUTPUT_FILE = join(PLUGIN_DIRECTORY, 'build', 'code.js');

// The Figma plugin sandbox rejects newer syntax such as `??` and `?.`, so lower it to ES2017.
const PLUGIN_SYNTAX_TARGET = 'es2017';

await buildPlugin();

async function buildPlugin(): Promise<void> {
	const combinedSource = [renderCommandCatalogDeclaration(), await readCombinedPluginSource()].join('\n');
	const { code } = await transform(combinedSource, {
		target: PLUGIN_SYNTAX_TARGET,
		format: 'esm',
		sourcefile: 'code.js',
	});
	await mkdir(dirname(PLUGIN_OUTPUT_FILE), { recursive: true });
	await writeFile(PLUGIN_OUTPUT_FILE, code);
	console.log(`Plugin built: ${PLUGIN_OUTPUT_FILE}`);
}

async function readCombinedPluginSource(): Promise<string> {
	const sources = await Promise.all(
		PLUGIN_SOURCE_FILES.map((fileName) => readFile(join(PLUGIN_DIRECTORY, fileName), 'utf8')),
	);
	return sources.join('\n');
}

function renderCommandCatalogDeclaration(): string {
	return `const COMMAND_CATALOG = ${JSON.stringify(buildCommandCatalog(EXTENDED_TOOL_DEFINITIONS))};`;
}
