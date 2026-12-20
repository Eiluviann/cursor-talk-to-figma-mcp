import { writeFile } from 'node:fs/promises';

type RelayResponse = { id: string; result?: unknown; error?: string };
type PendingCommand = { resolve: (value: unknown) => void; reject: (error: Error) => void };
type CheckOutcome = { name: string; isPassed: boolean; detail: string };
type NodeSummary = { id: string; name: string };

const RELAY_URL = process.env.RELAY_URL ?? 'ws://127.0.0.1:3055';
const COMMAND_TIMEOUT_MS = 30_000;
const SMOKE_TEST_PREFIX = 'MCP smoke test';

const channel = process.argv[2];
const shouldKeepNodes = process.argv.includes('--keep');
const snapshotPath = process.argv.find((argument) => argument.startsWith('--snapshot='))?.slice('--snapshot='.length);

if (channel === undefined || channel.startsWith('--')) {
	throw new Error('Usage: bun scripts/smoke-test.ts <channel> [--keep] [--snapshot=path.png]');
}

const socket = await openRelaySocket(RELAY_URL);
const pendingCommands = new Map<string, PendingCommand>();
const outcomes: CheckOutcome[] = [];
socket.addEventListener('message', (event) => resolvePendingCommand(String(event.data)));
socket.send(JSON.stringify({ type: 'join', channel }));
await delay(300);

try {
	await runSmokeTest();
} finally {
	reportOutcomes();
	socket.close();
}

async function runSmokeTest(): Promise<void> {
	await check('get_pages', () => sendCommand('get_pages', {}));

	const frame = await sendNode('create_frame', { x: -4000, y: 0, width: 900, height: 700, name: `${SMOKE_TEST_PREFIX} A` });
	const targetFrame = await sendNode('create_frame', { x: -2900, y: 0, width: 400, height: 300, name: `${SMOKE_TEST_PREFIX} B` });
	const inFrame = { parentId: frame.id };

	const ellipse = await checkNode('create_ellipse', { ...inFrame, x: 20, y: 20, width: 120, height: 120, fillColor: '#FF6B6B' });
	const polygon = await checkNode('create_polygon', { ...inFrame, x: 160, y: 20, width: 120, height: 120, pointCount: 6 });
	const star = await checkNode('create_star', { ...inFrame, x: 300, y: 20, width: 120, height: 120, pointCount: 5, innerRadius: 0.4 });
	const line = await checkNode('create_line', { ...inFrame, x: 20, y: 170, length: 400, strokeColor: '#333333', strokeWeight: 2 });
	const svg = await checkNode('create_node_from_svg', {
		...inFrame,
		x: 440,
		y: 20,
		svg: '<svg width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M24 4 L44 44 L4 44 Z" fill="#4D96FF"/></svg>',
	});

	const unionLeft = await sendNode('create_ellipse', { ...inFrame, x: 20, y: 200, width: 80, height: 80 });
	const unionRight = await sendNode('create_ellipse', { ...inFrame, x: 60, y: 200, width: 80, height: 80 });
	await check('boolean_operation', () => sendCommand('boolean_operation', { nodeIds: [unionLeft.id, unionRight.id], operation: 'UNION', name: 'Union' }));
	await check('flatten_nodes', () => sendCommand('flatten_nodes', { nodeIds: [star.id] }));

	const group = await checkNode('group_nodes', { nodeIds: [line.id, svg.id], name: 'Group' });
	await check('ungroup_node', () => sendCommand('ungroup_node', { nodeId: group.id }));
	await check('reorder_node', () => sendCommand('reorder_node', { nodeId: ellipse.id, position: 'front' }));
	await check('set_node_properties', () =>
		sendCommand('set_node_properties', { nodeId: frame.id, properties: { opacity: 0.95, clipsContent: true, cornerSmoothing: 0.6 } }),
	);
	await check('set_constraints', () => sendCommand('set_constraints', { nodeId: ellipse.id, horizontal: 'CENTER', vertical: 'SCALE' }));
	await check('set_fills (gradient)', () =>
		sendCommand('set_fills', {
			nodeId: polygon.id,
			paints: [{ type: 'GRADIENT_LINEAR', angle: 90, stops: [{ position: 0, color: '#FFD93D' }, { position: 1, color: '#6BCB77' }] }],
		}),
	);
	await check('set_fills (strokes)', () =>
		sendCommand('set_fills', { nodeId: polygon.id, target: 'strokes', paints: [{ type: 'SOLID', color: '#222222' }] }),
	);
	await check('set_effects', () =>
		sendCommand('set_effects', {
			nodeId: polygon.id,
			effects: [{ type: 'DROP_SHADOW', color: '#00000055', offset: { x: 0, y: 6 }, radius: 12 }, { type: 'LAYER_BLUR', radius: 1 }],
		}),
	);
	await check('set_stroke_properties', () =>
		sendCommand('set_stroke_properties', { nodeId: polygon.id, strokeWeight: 3, strokeAlign: 'OUTSIDE', dashPattern: [6, 3], strokeJoin: 'ROUND' }),
	);

	const text = await sendNode('create_text', { ...inFrame, x: 20, y: 320, text: 'Smoke test heading', fontSize: 24 });
	await check('set_text_properties', () =>
		sendCommand('set_text_properties', { nodeId: text.id, fontStyle: 'Bold', lineHeight: 32, letterSpacing: { unit: 'PERCENT', value: -1 }, textAlignHorizontal: 'CENTER' }),
	);
	await check('set_text_properties (range)', () =>
		sendCommand('set_text_properties', { nodeId: text.id, start: 0, end: 5, color: '#FF6B6B', textDecoration: 'UNDERLINE' }),
	);
	await check('get_available_fonts', () => sendCommand('get_available_fonts', { query: 'Inter', limit: 3 }));
	await check('set_layout_grids', () =>
		sendCommand('set_layout_grids', { nodeId: frame.id, grids: [{ pattern: 'COLUMNS', count: 6, gutterSize: 16, offset: 24 }] }),
	);

	await runComponentChecks(frame.id);
	await runVariableChecks(frame.id, ellipse.id);
	await runStyleChecks(polygon.id, text.id);

	await check('set_reactions', () =>
		sendCommand('set_reactions', {
			nodeId: ellipse.id,
			reactions: [{ trigger: 'ON_CLICK', action: 'navigate', destinationId: targetFrame.id, transition: { type: 'SMART_ANIMATE', durationMs: 300, easing: 'EASE_OUT' } }],
		}),
	);
	await check('create_flow_starting_point', () => sendCommand('create_flow_starting_point', { nodeId: frame.id, name: `${SMOKE_TEST_PREFIX} flow` }));
	await check('execute_plugin_code', () => sendCommand('execute_plugin_code', { code: 'return figma.currentPage.name;' }));
	await check('execute_plugin_code (no result)', () => sendCommand('execute_plugin_code', { code: 'const unused = 1;' }));
	await runPageChecks();

	if (snapshotPath !== undefined) await saveSnapshot(frame.id, snapshotPath);
	if (!shouldKeepNodes) await sendCommand('delete_multiple_nodes', { nodeIds: [frame.id, targetFrame.id] });
}

async function runComponentChecks(parentId: string): Promise<void> {
	const defaultVariantShape = await sendNode('create_rectangle', { parentId, x: 20, y: 420, width: 120, height: 40, name: 'State=Default' });
	const hoverVariantShape = await sendNode('create_rectangle', { parentId, x: 160, y: 420, width: 120, height: 40, name: 'State=Hover' });
	const defaultVariant = await checkNode('create_component', { nodeId: defaultVariantShape.id, description: 'Smoke test variant' });
	const hoverVariant = await sendNode('create_component', { nodeId: hoverVariantShape.id });
	const componentSet = await checkNode('combine_as_variants', { componentIds: [defaultVariant.id, hoverVariant.id], name: `${SMOKE_TEST_PREFIX} button` });

	const added = await check('add_component_property', () =>
		sendCommand('add_component_property', { componentId: componentSet.id, name: 'Show icon', type: 'BOOLEAN', defaultValue: true }),
	);
	const propertyKey = readProperty(added, 'propertyKey');
	await check('edit_component_property', () =>
		sendCommand('edit_component_property', { componentId: componentSet.id, propertyName: propertyKey, newName: 'Has icon' }),
	);

	const labelledComponent = await sendNode('create_component', { parentId, x: 300, y: 420, width: 160, height: 40, name: `${SMOKE_TEST_PREFIX} label` });
	const label = await sendNode('create_text', { parentId: labelledComponent.id, x: 8, y: 8, text: 'Label' });
	const labelProperty = await sendCommand('add_component_property', { componentId: labelledComponent.id, name: 'Label', type: 'TEXT', defaultValue: 'Label' });
	await check('set_component_property_references', () =>
		sendCommand('set_component_property_references', { nodeId: label.id, references: { characters: readProperty(labelProperty, 'propertyKey') } }),
	);
	await check('delete_component_property', () =>
		sendCommand('delete_component_property', { componentId: labelledComponent.id, propertyName: readProperty(labelProperty, 'propertyKey') }),
	);

	const instanceId = String(
		await sendCommand('execute_plugin_code', {
			code: `const variant = await figma.getNodeByIdAsync(${JSON.stringify(defaultVariant.id)}); const instance = variant.createInstance(); instance.x = -4000; instance.y = 760; return instance.id;`,
		}),
	);
	await check('set_instance_properties', () => sendCommand('set_instance_properties', { instanceId, properties: { State: 'Hover' } }));
	await check('swap_instance_component', () => sendCommand('swap_instance_component', { instanceId, componentId: defaultVariant.id }));
	await check('detach_instance', async () => {
		const detached = await sendCommand('detach_instance', { instanceId });
		await sendCommand('delete_node', { nodeId: readProperty(detached, 'id') });
		return detached;
	});
}

async function runVariableChecks(frameId: string, ellipseId: string): Promise<void> {
	const collection = await check('create_variable_collection', () =>
		sendCommand('create_variable_collection', { name: `${SMOKE_TEST_PREFIX} tokens`, modes: ['Light'] }),
	);
	const collectionId = readProperty(collection, 'id');
	await check('add_variable_mode (Starter plan may refuse)', () => sendCommand('add_variable_mode', { collectionId, name: 'Dark' }));

	const colorVariable = await check('create_variable', () =>
		sendCommand('create_variable', { collectionId, name: 'color/accent', type: 'COLOR', values: { Light: '#4D96FF' }, scopes: ['ALL_FILLS'] }),
	);
	const radiusVariable = await sendCommand('create_variable', { collectionId, name: 'radius/card', type: 'FLOAT', values: { Light: 12 } });
	await check('set_variable_value', () => sendCommand('set_variable_value', { variableId: readProperty(radiusVariable, 'id'), mode: 'Light', value: 16 }));
	await check('bind_variable', () => sendCommand('bind_variable', { nodeId: frameId, field: 'topLeftRadius', variableId: readProperty(radiusVariable, 'id') }));
	await check('bind_paint_variable', () => sendCommand('bind_paint_variable', { nodeId: ellipseId, variableId: readProperty(colorVariable, 'id') }));
	await check('set_variable_mode_for_node', () => sendCommand('set_variable_mode_for_node', { nodeId: frameId, collectionId, mode: 'Light' }));
	await check('get_local_variables', () => sendCommand('get_local_variables', { collectionId }));

	const temporaryVariable = await sendCommand('create_variable', { collectionId, name: 'temporary', type: 'STRING', values: { Light: 'x' } });
	await check('delete_variable', () => sendCommand('delete_variable', { variableId: readProperty(temporaryVariable, 'id') }));
	if (!shouldKeepNodes) {
		await sendCommand('execute_plugin_code', {
			code: `(await figma.variables.getVariableCollectionByIdAsync(${JSON.stringify(collectionId)})).remove(); return true;`,
		});
	}
}

async function runStyleChecks(shapeId: string, textId: string): Promise<void> {
	const paintStyle = await check('create_paint_style', () =>
		sendCommand('create_paint_style', { name: `${SMOKE_TEST_PREFIX}/Accent`, paints: [{ type: 'SOLID', color: '#4D96FF' }] }),
	);
	const textStyle = await check('create_text_style', () =>
		sendCommand('create_text_style', { name: `${SMOKE_TEST_PREFIX}/Heading`, fontFamily: 'Inter', fontStyle: 'Bold', fontSize: 28, lineHeight: 36 }),
	);
	const effectStyle = await check('create_effect_style', () =>
		sendCommand('create_effect_style', { name: `${SMOKE_TEST_PREFIX}/Shadow`, effects: [{ type: 'DROP_SHADOW', radius: 16 }] }),
	);
	await check('apply_style (fill)', () => sendCommand('apply_style', { nodeId: shapeId, styleId: readProperty(paintStyle, 'id'), target: 'fill' }));
	await check('apply_style (text)', () => sendCommand('apply_style', { nodeId: textId, styleId: readProperty(textStyle, 'id'), target: 'text' }));
	await check('apply_style (effect)', () => sendCommand('apply_style', { nodeId: shapeId, styleId: readProperty(effectStyle, 'id'), target: 'effect' }));
	if (shouldKeepNodes) return;
	for (const style of [paintStyle, textStyle, effectStyle]) {
		await check('delete_style', () => sendCommand('delete_style', { styleId: readProperty(style, 'id') }));
	}
}

async function runPageChecks(): Promise<void> {
	const pages = await sendCommand('get_pages', {});
	const originalPageId = readProperty(pages, 'currentPageId');
	const page = await check('create_page (Starter plan limits pages)', () => sendCommand('create_page', { name: `${SMOKE_TEST_PREFIX} page` }));
	if (page === undefined) return;
	await check('set_current_page', () => sendCommand('set_current_page', { pageId: readProperty(page, 'id') }));
	await sendCommand('set_current_page', { pageId: originalPageId });
	await sendCommand('delete_node', { nodeId: readProperty(page, 'id') });
}

async function saveSnapshot(nodeId: string, path: string): Promise<void> {
	const exported = await sendCommand('export_node_as_image', { nodeId, format: 'PNG', scale: 1 });
	await writeFile(path, Buffer.from(readProperty(exported, 'imageData'), 'base64'));
	console.log(`Snapshot saved: ${path}`);
}

async function check(name: string, run: () => Promise<unknown>): Promise<unknown> {
	try {
		const result = await run();
		outcomes.push({ name, isPassed: true, detail: JSON.stringify(result)?.slice(0, 140) ?? 'null' });
		return result;
	} catch (error) {
		outcomes.push({ name, isPassed: false, detail: error instanceof Error ? error.message : String(error) });
		return undefined;
	}
}

async function checkNode(command: string, params: Record<string, unknown>): Promise<NodeSummary> {
	const result = await check(command, () => sendCommand(command, params));
	return toNodeSummary(command, result);
}

async function sendNode(command: string, params: Record<string, unknown>): Promise<NodeSummary> {
	return toNodeSummary(command, await sendCommand(command, params));
}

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

function resolvePendingCommand(rawMessage: string): void {
	const response = parseRelayResponse(rawMessage);
	if (response === undefined) return;
	const pending = pendingCommands.get(response.id);
	if (pending === undefined) return;
	pendingCommands.delete(response.id);
	if (response.error !== undefined) pending.reject(new Error(response.error));
	else pending.resolve(response.result);
}

function reportOutcomes(): void {
	for (const outcome of outcomes) {
		console.log(`${outcome.isPassed ? 'PASS' : 'FAIL'}  ${outcome.name}  ${outcome.detail}`);
	}
	const failedCount = outcomes.filter((outcome) => !outcome.isPassed).length;
	console.log(`\n${outcomes.length - failedCount}/${outcomes.length} checks passed`);
}

function openRelaySocket(url: string): Promise<WebSocket> {
	return new Promise((resolve, reject) => {
		const relaySocket = new WebSocket(url);
		relaySocket.addEventListener('open', () => resolve(relaySocket));
		relaySocket.addEventListener('error', () => reject(new Error(`Cannot reach the relay at ${url}`)));
	});
}

function parseRelayResponse(rawMessage: string): RelayResponse | undefined {
	const parsed: unknown = JSON.parse(rawMessage);
	if (!isRecord(parsed) || !isRecord(parsed.message)) return undefined;
	const { id, result, error } = parsed.message;
	if (typeof id !== 'string' || !('result' in parsed.message || 'error' in parsed.message)) return undefined;
	return { id, result, error: typeof error === 'string' ? error : undefined };
}

function toNodeSummary(command: string, result: unknown): NodeSummary {
	if (!isRecord(result) || typeof result.id !== 'string') throw new Error(`${command} returned no node: ${JSON.stringify(result)}`);
	return { id: result.id, name: String(result.name) };
}

function readProperty(value: unknown, key: string): string {
	if (!isRecord(value) || value[key] === undefined) throw new Error(`Missing ${key} in ${JSON.stringify(value)}`);
	return String(value[key]);
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null;
}

function delay(milliseconds: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
