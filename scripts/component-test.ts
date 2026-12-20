import { writeFile } from 'node:fs/promises';
import { connectToRelay, isRecord, readProperty } from './relay-client.ts';

type CheckOutcome = { name: string; isPassed: boolean; detail: string };

const BASE_X = -8000;
const STAR_SVG = '<svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M8 1l2.2 4.5 4.8.7-3.5 3.4.8 4.9L8 12.2 3.7 14.5l.8-4.9L1 6.2l4.8-.7z" fill="#FFFFFF"/></svg>';
const HEART_SVG = '<svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M8 14s-6-3.6-6-8a3.5 3.5 0 0 1 6-2.4A3.5 3.5 0 0 1 14 6c0 4.4-6 8-6 8z" fill="#FFFFFF"/></svg>';

const channel = process.argv[2];
const shouldKeepNodes = process.argv.includes('--keep');
const snapshotPath = process.argv.find((argument) => argument.startsWith('--snapshot='))?.slice('--snapshot='.length);
if (channel === undefined || channel.startsWith('--')) {
	throw new Error('Usage: bun scripts/component-test.ts <channel> [--keep] [--snapshot=path.png]');
}

const relay = await connectToRelay(channel);
const outcomes: CheckOutcome[] = [];
const createdNodeIds: string[] = [];

try {
	await runComponentWorkflow();
} catch (error) {
	outcomes.push({ name: 'workflow aborted', isPassed: false, detail: error instanceof Error ? error.message : String(error) });
} finally {
	if (!shouldKeepNodes && createdNodeIds.length > 0) await relay.sendCommand('delete_multiple_nodes', { nodeIds: createdNodeIds }).catch(() => undefined);
	reportOutcomes();
	relay.close();
}

async function runComponentWorkflow(): Promise<void> {
	const starIcon = await createIconComponent('Icon/Star', STAR_SVG, 0);
	const heartIcon = await createIconComponent('Icon/Heart', HEART_SVG, 40);

	const defaultVariantId = await createButtonVariant(starIcon, 'Size=Medium, State=Default', 0);
	const hoverClone = await step('clone component for a variant', () => relay.sendCommand('clone_node', { nodeId: defaultVariantId, x: BASE_X + 200, y: 100 }));
	const hoverVariantId = readProperty(hoverClone, 'id');
	createdNodeIds.push(hoverVariantId);
	await step('rename_node variant', () => relay.sendCommand('rename_node', { nodeId: hoverVariantId, name: 'Size=Medium, State=Hover' }));
	await step('recolor hover variant', () => relay.sendCommand('set_fill_color', { nodeId: hoverVariantId, color: { r: 0.1, g: 0.3, b: 0.8, a: 1 } }));

	const componentSet = await step('combine_as_variants', () => relay.sendCommand('combine_as_variants', { componentIds: [defaultVariantId, hoverVariantId], name: 'Button' }));
	const componentSetId = readProperty(componentSet, 'id');
	createdNodeIds.splice(0, createdNodeIds.length, ...createdNodeIds.filter((id) => id !== defaultVariantId && id !== hoverVariantId), componentSetId);

	const labelKey = await addProperty(componentSetId, 'Label', 'TEXT', 'Button');
	const showIconKey = await addProperty(componentSetId, 'Show icon', 'BOOLEAN', true);
	const iconKey = await addProperty(componentSetId, 'Icon', 'INSTANCE_SWAP', starIcon);
	await linkVariantLayers(defaultVariantId, labelKey, showIconKey, iconKey);
	await linkVariantLayers(hoverVariantId, 'Label', 'Show icon', 'Icon');

	await step('get_local_components lists variants and icons', async () => {
		const listed = await relay.sendCommand('get_local_components', {});
		const listedIds = isRecord(listed) && Array.isArray(listed.components) ? listed.components.map((component) => readProperty(component, 'id')) : [];
		for (const id of [defaultVariantId, hoverVariantId, starIcon, heartIcon]) {
			if (!listedIds.includes(id)) throw new Error(`${id} missing from get_local_components`);
		}
		return listed;
	});
	await step('get_component_info describes the set', async () => {
		const info = await relay.sendCommand('get_component_info', { nodeId: componentSetId });
		if (!isRecord(info) || !Array.isArray(info.properties) || info.properties.length !== 5 || !Array.isArray(info.variants) || info.variants.length !== 2) {
			throw new Error(`Incomplete component info: ${JSON.stringify(info)}`);
		}
		return info;
	});

	const screen = await relay.sendCommand('create_frame', { x: BASE_X, y: 400, width: 600, height: 400, name: 'Component test screen', fillColor: { r: 1, g: 1, b: 1, a: 1 } });
	const screenId = readProperty(screen, 'id');
	createdNodeIds.push(screenId);

	const setInstance = await step('create_component_instance from a set with properties', () =>
		relay.sendCommand('create_component_instance', { componentId: componentSetId, parentId: screenId, x: 20, y: 300, properties: { State: 'Hover', Label: 'From set', 'Show icon': false } }),
	);
	await verify('set instance got variant and properties', readProperty(setInstance, 'id'), (instance) =>
		instance.variant === 'Size=Medium, State=Hover' && instance.label === 'From set' && instance.isIconVisible === false,
	);
	await step('get_component_info on an instance', () => relay.sendCommand('get_component_info', { nodeId: readProperty(setInstance, 'id') }));
	const firstInstanceId = await createInstance(defaultVariantId, screenId, 20, 20);
	const secondInstanceId = await createInstance(defaultVariantId, screenId, 220, 20);

	await step('set_instance_properties by key', () =>
		relay.sendCommand('set_instance_properties', {
			instanceId: firstInstanceId,
			properties: { [labelKey]: 'Buy now', [iconKey]: heartIcon, State: 'Hover' },
		}),
	);
	await verify('instance shows the new label, icon and variant', firstInstanceId, (instance) =>
		instance.label === 'Buy now' && instance.iconComponent === 'Icon/Heart' && instance.variant === 'Size=Medium, State=Hover',
	);
	await step('set_instance_properties by bare name', () => relay.sendCommand('set_instance_properties', { instanceId: secondInstanceId, properties: { Label: 'Cancel', 'Show icon': false } }));
	await verify('bare names applied', secondInstanceId, (instance) => instance.label === 'Cancel' && instance.isIconVisible === false);

	await step('edit main component propagates', () => relay.sendCommand('set_padding', { nodeId: defaultVariantId, paddingLeft: 40, paddingRight: 40 }));
	await verify('instance picked up new padding', secondInstanceId, (instance) => instance.paddingLeft === 40);

	const thirdInstanceId = await createInstance(defaultVariantId, screenId, 420, 20);
	await step('get_instance_overrides', () => relay.sendCommand('get_instance_overrides', { instanceNodeId: firstInstanceId }));
	await step('set_instance_overrides copies overrides', () => relay.sendCommand('set_instance_overrides', { sourceInstanceId: firstInstanceId, targetNodeIds: [thirdInstanceId] }));
	await verify('copied overrides applied', thirdInstanceId, (instance) => instance.label === 'Buy now');

	await runNestedComponentChecks(defaultVariantId, screenId);

	await step('swap_instance_component', () => relay.sendCommand('swap_instance_component', { instanceId: secondInstanceId, componentId: hoverVariantId }));
	await verify('swap kept the label override', secondInstanceId, (instance) => instance.variant === 'Size=Medium, State=Hover' && instance.label === 'Cancel');
	await step('detach_instance', () => relay.sendCommand('detach_instance', { instanceId: thirdInstanceId }));

	if (snapshotPath !== undefined) {
		const exported = await relay.sendCommand('export_node_as_image', { nodeId: screenId, format: 'PNG', scale: 1 });
		await writeFile(snapshotPath, Buffer.from(readProperty(exported, 'imageData'), 'base64'));
	}
}

async function runNestedComponentChecks(buttonVariantId: string, screenId: string): Promise<void> {
	const card = await relay.sendCommand('create_frame', {
		x: BASE_X + 400,
		y: 0,
		width: 240,
		name: 'Card',
		layoutMode: 'VERTICAL',
		paddingTop: 16,
		paddingRight: 16,
		paddingBottom: 16,
		paddingLeft: 16,
		itemSpacing: 12,
		layoutSizingVertical: 'HUG',
		fillColor: { r: 0.95, g: 0.95, b: 0.97, a: 1 },
	});
	const cardId = readProperty(card, 'id');
	createdNodeIds.push(cardId);
	await relay.sendCommand('create_text', { parentId: cardId, text: 'Card title', fontSize: 18 });
	await createInstance(buttonVariantId, cardId, 0, 0, false);
	const cardComponent = await step('create_component from a frame holding an instance', () => relay.sendCommand('create_component', { nodeId: cardId }));
	const cardComponentId = readProperty(cardComponent, 'id');
	createdNodeIds.push(cardComponentId);

	const cardInstanceId = await createInstance(cardComponentId, screenId, 20, 120);
	const nestedButtonId = String(
		await relay.sendCommand('execute_plugin_code', {
			code: `const card = await figma.getNodeByIdAsync(${JSON.stringify(cardInstanceId)}); return card.findOne((node) => node.type === 'INSTANCE').id;`,
		}),
	);
	await step('set_instance_properties on a nested instance', () => relay.sendCommand('set_instance_properties', { instanceId: nestedButtonId, properties: { Label: 'Nested' } }));
	await verify('nested override applied', nestedButtonId, (instance) => instance.label === 'Nested');
}

async function createIconComponent(name: string, svg: string, offsetY: number): Promise<string> {
	const vector = await step(`create_node_from_svg ${name}`, () => relay.sendCommand('create_node_from_svg', { svg, x: BASE_X - 100, y: offsetY, name }));
	const component = await step(`create_component ${name}`, () => relay.sendCommand('create_component', { nodeId: readProperty(vector, 'id') }));
	const componentId = readProperty(component, 'id');
	createdNodeIds.push(componentId);
	return componentId;
}

async function createButtonVariant(iconComponentId: string, name: string, offsetX: number): Promise<string> {
	const frame = await relay.sendCommand('create_frame', {
		x: BASE_X + offsetX,
		y: 100,
		name,
		layoutMode: 'HORIZONTAL',
		paddingTop: 10,
		paddingRight: 16,
		paddingBottom: 10,
		paddingLeft: 16,
		itemSpacing: 8,
		counterAxisAlignItems: 'CENTER',
		layoutSizingHorizontal: 'HUG',
		layoutSizingVertical: 'HUG',
		fillColor: { r: 0.12, g: 0.5, b: 1, a: 1 },
	});
	const frameId = readProperty(frame, 'id');
	await createInstance(iconComponentId, frameId, 0, 0, false);
	await relay.sendCommand('create_text', { parentId: frameId, text: 'Button', fontSize: 14, fontColor: { r: 1, g: 1, b: 1, a: 1 } });
	const component = await step('create_component from an auto-layout frame', () => relay.sendCommand('create_component', { nodeId: frameId }));
	const componentId = readProperty(component, 'id');
	createdNodeIds.push(componentId);
	return componentId;
}

async function addProperty(componentSetId: string, name: string, type: string, defaultValue: unknown): Promise<string> {
	const added = await step(`add_component_property ${type}`, () => relay.sendCommand('add_component_property', { componentId: componentSetId, name, type, defaultValue }));
	return readProperty(added, 'propertyKey');
}

async function linkVariantLayers(variantId: string, labelKey: string, showIconKey: string, iconKey: string): Promise<void> {
	const variantInfo = await relay.sendCommand('get_node_info', { nodeId: variantId });
	const children = isRecord(variantInfo) && Array.isArray(variantInfo.children) ? variantInfo.children.filter(isRecord) : [];
	const textLayer = children.find((child) => child.type === 'TEXT');
	const iconLayer = children.find((child) => child.type === 'INSTANCE');
	if (textLayer === undefined || iconLayer === undefined) throw new Error(`get_node_info gave no text/icon children for ${variantId}: ${JSON.stringify(variantInfo).slice(0, 200)}`);
	await step('link text layer to TEXT property', () => relay.sendCommand('set_component_property_references', { nodeId: String(textLayer.id), references: { characters: labelKey } }));
	await step('link icon to BOOLEAN and INSTANCE_SWAP', () =>
		relay.sendCommand('set_component_property_references', { nodeId: String(iconLayer.id), references: { visible: showIconKey, mainComponent: iconKey } }),
	);
}

async function createInstance(componentId: string, parentId: string, x: number, y: number, shouldCheck = true): Promise<string> {
	const run = () => relay.sendCommand('create_component_instance', { componentId, parentId, x, y });
	const instance = shouldCheck ? await step('create_component_instance', run) : await run();
	return readProperty(instance, 'id');
}

async function verify(name: string, instanceId: string, isExpected: (instance: Record<string, unknown>) => boolean): Promise<void> {
	await step(name, async () => {
		const instance = await relay.sendCommand('execute_plugin_code', {
			code: `const node = await figma.getNodeByIdAsync(${JSON.stringify(instanceId)});
const text = node.findOne((child) => child.type === 'TEXT');
const icon = node.findOne((child) => child.type === 'INSTANCE');
const main = await node.getMainComponentAsync();
return { label: text && text.characters, isIconVisible: icon ? icon.visible : undefined, iconComponent: icon ? (await icon.getMainComponentAsync()).name : undefined, variant: main.name, paddingLeft: node.paddingLeft };`,
		});
		if (!isRecord(instance) || !isExpected(instance)) throw new Error(`Unexpected state: ${JSON.stringify(instance)}`);
		return instance;
	});
}

async function step(name: string, run: () => Promise<unknown>): Promise<unknown> {
	try {
		const result = await run();
		outcomes.push({ name, isPassed: true, detail: JSON.stringify(result)?.slice(0, 160) ?? 'null' });
		return result;
	} catch (error) {
		outcomes.push({ name, isPassed: false, detail: error instanceof Error ? error.message : String(error) });
		return undefined;
	}
}

function reportOutcomes(): void {
	for (const outcome of outcomes) console.log(`${outcome.isPassed ? 'PASS' : 'FAIL'}  ${outcome.name}  ${outcome.detail}`);
	const failedCount = outcomes.filter((outcome) => !outcome.isPassed).length;
	console.log(`\n${outcomes.length - failedCount}/${outcomes.length} checks passed`);
}
