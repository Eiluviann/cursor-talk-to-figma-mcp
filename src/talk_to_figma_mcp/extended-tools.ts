import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { CatalogToolRegistry, type SendCatalogCommand } from './catalog-tool-registry.js';
import type { CommandDefinition } from './command-catalog.js';
import { createExecutePluginCodeHooks } from './plugin-code-command.js';

const colorSchema = z
	.union([
		z.string(),
		z.object({
			r: z.number().min(0).max(1),
			g: z.number().min(0).max(1),
			b: z.number().min(0).max(1),
			a: z.number().min(0).max(1).optional(),
		}),
	])
	.describe('Hex like "#1E90FF" or "#1E90FF80", or { r, g, b, a } with channels from 0 to 1');

const nodeIdSchema = z.string().describe('Figma node ID, e.g. "12:34"');
const nodeIdsSchema = z.array(z.string()).min(1).describe('Figma node IDs');
const optionalParentIdSchema = z.string().optional().describe('Parent node ID; defaults to the current page');

const placementShape = {
	x: z.number().optional().describe('X position relative to the parent'),
	y: z.number().optional().describe('Y position relative to the parent'),
	width: z.number().positive().optional(),
	height: z.number().positive().optional(),
	name: z.string().optional(),
	parentId: optionalParentIdSchema,
	fillColor: colorSchema.optional(),
};

const gradientStopSchema = z.object({
	position: z.number().min(0).max(1),
	color: colorSchema,
});

const paintSchema = z.discriminatedUnion('type', [
	z.object({
		type: z.literal('SOLID'),
		color: colorSchema,
		opacity: z.number().min(0).max(1).optional(),
		visible: z.boolean().optional(),
	}),
	z.object({
		type: z.enum(['GRADIENT_LINEAR', 'GRADIENT_RADIAL', 'GRADIENT_ANGULAR', 'GRADIENT_DIAMOND']),
		stops: z.array(gradientStopSchema).min(2),
		angle: z.number().optional().describe('Degrees; 0 runs left to right, 90 top to bottom'),
		opacity: z.number().min(0).max(1).optional(),
	}),
	z.object({
		type: z.literal('IMAGE'),
		imageHash: z.string().describe('Hash of an image already in the file, e.g. from set_image_fill'),
		scaleMode: z.enum(['FILL', 'FIT', 'CROP', 'TILE']).optional(),
		opacity: z.number().min(0).max(1).optional(),
	}),
]);

const effectSchema = z.object({
	type: z.enum(['DROP_SHADOW', 'INNER_SHADOW', 'LAYER_BLUR', 'BACKGROUND_BLUR']),
	color: colorSchema.optional().describe('Shadows only; default "#00000040"'),
	offset: z.object({ x: z.number(), y: z.number() }).optional().describe('Shadows only; default { x: 0, y: 4 }'),
	radius: z.number().min(0).optional().describe('Blur radius; default 8'),
	spread: z.number().optional().describe('Shadows only'),
	visible: z.boolean().optional(),
	blendMode: z.string().optional(),
	showShadowBehindNode: z.boolean().optional(),
});

const lineHeightSchema = z
	.union([
		z.literal('AUTO'),
		z.number(),
		z.object({ unit: z.enum(['PIXELS', 'PERCENT']), value: z.number() }),
	])
	.describe('"AUTO", pixels as a number, or { unit, value }');

const letterSpacingSchema = z
	.union([z.number(), z.object({ unit: z.enum(['PIXELS', 'PERCENT']), value: z.number() })])
	.describe('Pixels as a number, or { unit, value }');

const textStyleShape = {
	fontFamily: z.string().optional(),
	fontStyle: z.string().optional().describe('e.g. "Regular", "Bold", "Semi Bold"'),
	fontSize: z.number().positive().optional(),
	lineHeight: lineHeightSchema.optional(),
	letterSpacing: letterSpacingSchema.optional(),
	textCase: z.enum(['ORIGINAL', 'UPPER', 'LOWER', 'TITLE', 'SMALL_CAPS', 'SMALL_CAPS_FORCED']).optional(),
	textDecoration: z.enum(['NONE', 'UNDERLINE', 'STRIKETHROUGH']).optional(),
};

const layoutGridSchema = z.object({
	pattern: z.enum(['COLUMNS', 'ROWS', 'GRID']),
	count: z.number().int().positive().optional(),
	gutterSize: z.number().min(0).optional(),
	offset: z.number().min(0).optional(),
	sectionSize: z.number().positive().optional(),
	alignment: z.enum(['MIN', 'MAX', 'STRETCH', 'CENTER']).optional(),
	color: colorSchema.optional(),
	visible: z.boolean().optional(),
});

const reactionSchema = z.object({
	trigger: z.enum([
		'ON_CLICK',
		'ON_HOVER',
		'ON_PRESS',
		'ON_DRAG',
		'AFTER_TIMEOUT',
		'MOUSE_ENTER',
		'MOUSE_LEAVE',
		'MOUSE_UP',
		'MOUSE_DOWN',
	]),
	delayMs: z.number().min(0).optional().describe('Timeout for AFTER_TIMEOUT, delay for MOUSE_* triggers'),
	action: z.enum(['navigate', 'swap', 'overlay', 'scroll_to', 'change_to', 'back', 'close', 'url']),
	destinationId: z.string().optional().describe('Target frame or variant for navigate/swap/overlay/scroll_to/change_to'),
	url: z.string().optional(),
	transition: z
		.object({
			type: z.enum([
				'INSTANT',
				'DISSOLVE',
				'SMART_ANIMATE',
				'SCROLL_ANIMATE',
				'MOVE_IN',
				'MOVE_OUT',
				'PUSH',
				'SLIDE_IN',
				'SLIDE_OUT',
			]),
			durationMs: z.number().min(0).optional(),
			easing: z
				.enum(['LINEAR', 'EASE_IN', 'EASE_OUT', 'EASE_IN_AND_OUT', 'GENTLE', 'QUICK', 'BOUNCY', 'SLOW'])
				.optional(),
			direction: z.enum(['LEFT', 'RIGHT', 'TOP', 'BOTTOM']).optional(),
			matchLayers: z.boolean().optional(),
		})
		.optional(),
});

const variableValueSchema = z
	.union([
		z.number(),
		z.boolean(),
		z.string(),
		colorSchema,
		z.object({ aliasVariableId: z.string() }),
	])
	.describe('Number, boolean, string, a color for COLOR variables, or { aliasVariableId } to point at another variable');

const componentPropertyValueSchema = z.union([z.string(), z.boolean()]);

/** The fork's tools: the source for both the server's tools and the plugin's command catalog. */
export const EXTENDED_TOOL_DEFINITIONS = [
	{
		name: 'create_ellipse',
		description: 'Create an ellipse, optionally as an arc or ring via arcData (angles in radians)',
		parameters: {
			...placementShape,
			arcData: z
				.object({
					startingAngle: z.number().optional(),
					endingAngle: z.number().optional(),
					innerRadius: z.number().min(0).max(1).optional(),
				})
				.optional(),
		},
	},
	{
		name: 'create_polygon',
		description: 'Create a regular polygon',
		parameters: { ...placementShape, pointCount: z.number().int().min(3).optional() },
	},
	{
		name: 'create_star',
		description: 'Create a star',
		parameters: {
			...placementShape,
			pointCount: z.number().int().min(3).optional(),
			innerRadius: z.number().min(0).max(1).optional().describe('Inner radius as a ratio of the outer radius'),
		},
	},
	{
		name: 'create_line',
		description: 'Create a straight line',
		parameters: {
			x: z.number().optional(),
			y: z.number().optional(),
			length: z.number().positive().optional(),
			rotation: z.number().optional().describe('Degrees, counter-clockwise'),
			strokeColor: colorSchema.optional(),
			strokeWeight: z.number().positive().optional(),
			name: z.string().optional(),
			parentId: optionalParentIdSchema,
		},
	},
	{
		name: 'create_node_from_svg',
		description: 'Create vector layers from an SVG string (icons, logos, custom paths). Returns the wrapping frame',
		parameters: {
			svg: z.string().describe('Complete SVG markup'),
			x: z.number().optional(),
			y: z.number().optional(),
			name: z.string().optional(),
			parentId: optionalParentIdSchema,
		},
	},
	{
		name: 'boolean_operation',
		description: 'Combine shapes with a boolean operation. SUBTRACT removes the later nodes from the first',
		parameters: {
			nodeIds: z.array(z.string()).min(2),
			operation: z.enum(['UNION', 'SUBTRACT', 'INTERSECT', 'EXCLUDE']),
			name: z.string().optional(),
		},
	},
	{
		name: 'flatten_nodes',
		description: 'Flatten nodes into a single vector',
		parameters: { nodeIds: nodeIdsSchema, name: z.string().optional() },
	},
	{
		name: 'group_nodes',
		description: 'Group nodes that share a parent',
		parameters: { nodeIds: nodeIdsSchema, name: z.string().optional() },
	},
	{
		name: 'ungroup_node',
		description: 'Ungroup a group, keeping its children in place',
		parameters: { nodeId: nodeIdSchema },
	},
	{
		name: 'reorder_node',
		description: 'Change a node\'s stacking order within its parent',
		parameters: {
			nodeId: nodeIdSchema,
			position: z.enum(['front', 'back', 'forward', 'backward']).optional(),
			index: z.number().int().min(0).optional().describe('Exact index among siblings; 0 is the back'),
		},
	},
	{
		name: 'set_node_properties',
		description:
			'Set general node properties: visible, locked, opacity, blendMode, rotation, isMask, clipsContent, cornerSmoothing, per-corner radii, auto-layout extras (layoutWrap, counterAxisSpacing, counterAxisAlignContent, layoutPositioning, strokesIncludedInLayout, itemReverseZIndex, layoutGrow, layoutAlign), min/max sizes, x and y. Reports what applied and what failed',
		parameters: {
			nodeId: nodeIdSchema,
			properties: z
				.object({
					visible: z.boolean(),
					locked: z.boolean(),
					opacity: z.number().min(0).max(1),
					blendMode: z.string(),
					rotation: z.number(),
					isMask: z.boolean(),
					clipsContent: z.boolean(),
					cornerSmoothing: z.number().min(0).max(1),
					topLeftRadius: z.number().min(0),
					topRightRadius: z.number().min(0),
					bottomLeftRadius: z.number().min(0),
					bottomRightRadius: z.number().min(0),
					layoutWrap: z.enum(['NO_WRAP', 'WRAP']),
					counterAxisSpacing: z.number(),
					counterAxisAlignContent: z.enum(['AUTO', 'SPACE_BETWEEN']),
					layoutPositioning: z.enum(['AUTO', 'ABSOLUTE']),
					strokesIncludedInLayout: z.boolean(),
					itemReverseZIndex: z.boolean(),
					layoutGrow: z.number().min(0).max(1),
					layoutAlign: z.enum(['MIN', 'CENTER', 'MAX', 'STRETCH', 'INHERIT']),
					minWidth: z.number().nullable(),
					maxWidth: z.number().nullable(),
					minHeight: z.number().nullable(),
					maxHeight: z.number().nullable(),
					x: z.number(),
					y: z.number(),
				})
				.partial(),
		},
	},
	{
		name: 'set_constraints',
		description: 'Set how a node resizes with its parent frame',
		parameters: {
			nodeId: nodeIdSchema,
			horizontal: z.enum(['MIN', 'CENTER', 'MAX', 'STRETCH', 'SCALE']).optional(),
			vertical: z.enum(['MIN', 'CENTER', 'MAX', 'STRETCH', 'SCALE']).optional(),
		},
	},
	{
		name: 'get_pages',
		description: 'List the pages of the document and which one is current',
		parameters: {},
	},
	{
		name: 'create_page',
		description: 'Create a page (the Starter plan limits pages per file)',
		parameters: { name: z.string().optional(), switchTo: z.boolean().optional() },
	},
	{
		name: 'set_current_page',
		description: 'Switch the current page; most other tools act on the current page',
		parameters: { pageId: nodeIdSchema },
	},
	{
		name: 'set_fills',
		description:
			'Replace a node\'s fills or strokes with solid colors, gradients (linear, radial, angular, diamond) or existing images. An empty list removes them',
		parameters: {
			nodeId: nodeIdSchema,
			paints: z.array(paintSchema),
			target: z.enum(['fills', 'strokes']).optional(),
		},
	},
	{
		name: 'set_effects',
		description: 'Replace a node\'s effects: drop and inner shadows, layer and background blur. An empty list removes them',
		parameters: { nodeId: nodeIdSchema, effects: z.array(effectSchema) },
	},
	{
		name: 'set_stroke_properties',
		description: 'Set stroke weight, alignment, dashes, caps, joins, per-side weights and color',
		parameters: {
			nodeId: nodeIdSchema,
			strokeColor: colorSchema.optional(),
			strokeWeight: z.number().min(0).optional(),
			strokeAlign: z.enum(['INSIDE', 'OUTSIDE', 'CENTER']).optional(),
			dashPattern: z.array(z.number().min(0)).optional().describe('e.g. [4, 2]; [] for a solid line'),
			strokeCap: z
				.enum(['NONE', 'ROUND', 'SQUARE', 'ARROW_LINES', 'ARROW_EQUILATERAL', 'DIAMOND_FILLED', 'TRIANGLE_FILLED', 'CIRCLE_FILLED'])
				.optional(),
			strokeJoin: z.enum(['MITER', 'BEVEL', 'ROUND']).optional(),
			strokeMiterLimit: z.number().optional(),
			strokeTopWeight: z.number().min(0).optional(),
			strokeRightWeight: z.number().min(0).optional(),
			strokeBottomWeight: z.number().min(0).optional(),
			strokeLeftWeight: z.number().min(0).optional(),
		},
	},
	{
		name: 'set_text_properties',
		description:
			'Style a text node: font, size, line height, letter spacing, case, decoration and color, for the whole node or a character range (start/end), plus alignment, auto-resize, paragraph spacing and truncation for the whole node',
		parameters: {
			nodeId: nodeIdSchema,
			...textStyleShape,
			color: colorSchema.optional(),
			start: z.number().int().min(0).optional().describe('Range start (inclusive)'),
			end: z.number().int().min(0).optional().describe('Range end (exclusive)'),
			textAlignHorizontal: z.enum(['LEFT', 'CENTER', 'RIGHT', 'JUSTIFIED']).optional(),
			textAlignVertical: z.enum(['TOP', 'CENTER', 'BOTTOM']).optional(),
			textAutoResize: z.enum(['NONE', 'WIDTH_AND_HEIGHT', 'HEIGHT', 'TRUNCATE']).optional(),
			paragraphSpacing: z.number().min(0).optional(),
			paragraphIndent: z.number().min(0).optional(),
			textTruncation: z.enum(['DISABLED', 'ENDING']).optional(),
			maxLines: z.number().int().positive().nullable().optional(),
		},
	},
	{
		name: 'get_available_fonts',
		description: 'List font families and styles available in Figma, filtered by a name fragment',
		parameters: {
			query: z.string().optional(),
			limit: z.number().int().positive().optional(),
		},
	},
	{
		name: 'set_layout_grids',
		description: 'Replace a frame\'s layout grids (columns, rows or a square grid). An empty list removes them',
		parameters: { nodeId: nodeIdSchema, grids: z.array(layoutGridSchema) },
	},
	{
		name: 'create_component',
		description: 'Turn an existing node into a component (nodeId), or create an empty component',
		parameters: {
			nodeId: z.string().optional().describe('Node to convert; omit to create an empty component'),
			description: z.string().optional(),
			...placementShape,
		},
	},
	{
		name: 'combine_as_variants',
		description: 'Combine components into a component set. Name each component like "Size=Large, State=Hover" first to define variant properties',
		parameters: {
			componentIds: z.array(z.string()).min(1),
			name: z.string().optional(),
			parentId: optionalParentIdSchema,
		},
	},
	{
		name: 'add_component_property',
		description:
			'Add a BOOLEAN, TEXT, INSTANCE_SWAP or VARIANT property to a component or component set. Returns the property key used by set_component_property_references and set_instance_properties',
		parameters: {
			componentId: nodeIdSchema,
			name: z.string(),
			type: z.enum(['BOOLEAN', 'TEXT', 'INSTANCE_SWAP', 'VARIANT']),
			defaultValue: componentPropertyValueSchema.describe('For INSTANCE_SWAP, a component ID'),
			preferredValues: z
				.array(z.object({ type: z.enum(['COMPONENT', 'COMPONENT_SET']), key: z.string() }))
				.optional(),
		},
	},
	{
		name: 'edit_component_property',
		description: 'Rename a component property or change its default value',
		parameters: {
			componentId: nodeIdSchema,
			propertyName: z.string().describe('Property name ("Label") or full key ("Label#12:0")'),
			newName: z.string().optional(),
			defaultValue: componentPropertyValueSchema.optional(),
		},
	},
	{
		name: 'delete_component_property',
		description: 'Delete a component property',
		parameters: { componentId: nodeIdSchema, propertyName: z.string() },
	},
	{
		name: 'set_component_property_references',
		description: 'Link a layer inside a component to component properties: its text (characters), visibility (visible) or swapped instance (mainComponent)',
		parameters: {
			nodeId: nodeIdSchema,
			references: z
				.object({
					characters: z.string(),
					visible: z.string(),
					mainComponent: z.string(),
				})
				.partial()
				.describe('Values are property names or keys from add_component_property'),
		},
	},
	{
		name: 'set_instance_properties',
		description: 'Set variants and component properties on an instance, nested instances included. Keys are property names ("Label") or full keys ("Label#1:4"); INSTANCE_SWAP values are component IDs',
		parameters: {
			instanceId: nodeIdSchema,
			properties: z.record(componentPropertyValueSchema),
		},
	},
	{
		name: 'get_component_info',
		description:
			'Describe a component, component set or instance: its properties (key, name, type, default, variant options), variants, which layers each property drives, and for instances the current values and nested instances',
		parameters: { nodeId: nodeIdSchema },
	},
	{
		name: 'swap_instance_component',
		description: 'Swap an instance to a different main component, keeping overrides where possible',
		parameters: { instanceId: nodeIdSchema, componentId: nodeIdSchema },
	},
	{
		name: 'detach_instance',
		description: 'Detach an instance into a plain frame',
		parameters: { instanceId: nodeIdSchema },
	},
	{
		name: 'get_local_variables',
		description: 'List local variable collections, their modes and variables with values per mode',
		parameters: { collectionId: z.string().optional() },
	},
	{
		name: 'create_variable_collection',
		description: 'Create a variable collection. The first mode name renames the default mode; the Starter plan may allow only one mode',
		parameters: { name: z.string(), modes: z.array(z.string()).optional() },
	},
	{
		name: 'add_variable_mode',
		description: 'Add a mode to a variable collection (limited on the Starter plan)',
		parameters: { collectionId: z.string(), name: z.string() },
	},
	{
		name: 'create_variable',
		description: 'Create a variable, optionally with values keyed by mode ID or mode name',
		parameters: {
			collectionId: z.string(),
			name: z.string().describe('Use slashes for groups, e.g. "color/primary"'),
			type: z.enum(['COLOR', 'FLOAT', 'STRING', 'BOOLEAN']),
			values: z.record(variableValueSchema).optional(),
			description: z.string().optional(),
			scopes: z.array(z.string()).optional().describe('e.g. ["ALL_FILLS"], ["GAP", "WIDTH_HEIGHT"], ["CORNER_RADIUS"]'),
		},
	},
	{
		name: 'set_variable_value',
		description: 'Set a variable\'s value for one mode (default mode if omitted)',
		parameters: {
			variableId: z.string(),
			mode: z.string().optional().describe('Mode ID or mode name'),
			value: variableValueSchema,
		},
	},
	{
		name: 'delete_variable',
		description: 'Delete a variable',
		parameters: { variableId: z.string() },
	},
	{
		name: 'bind_variable',
		description:
			'Bind a variable to a node field such as width, height, itemSpacing, padding*, cornerRadius, topLeftRadius, opacity, visible, strokeWeight, characters, fontSize, fontFamily, fontStyle, lineHeight, letterSpacing. Omit variableId to unbind',
		parameters: {
			nodeId: nodeIdSchema,
			field: z.string(),
			variableId: z.string().optional(),
		},
	},
	{
		name: 'bind_paint_variable',
		description: 'Bind a COLOR variable to a solid fill or stroke',
		parameters: {
			nodeId: nodeIdSchema,
			variableId: z.string(),
			target: z.enum(['fills', 'strokes']).optional(),
			paintIndex: z.number().int().min(0).optional(),
		},
	},
	{
		name: 'set_variable_mode_for_node',
		description: 'Choose which mode of a collection a frame and its children use, e.g. Dark',
		parameters: {
			nodeId: nodeIdSchema,
			collectionId: z.string(),
			mode: z.string().describe('Mode ID or mode name'),
		},
	},
	{
		name: 'create_paint_style',
		description: 'Create a color or gradient style',
		parameters: {
			name: z.string(),
			paints: z.array(paintSchema).min(1),
			description: z.string().optional(),
		},
	},
	{
		name: 'create_text_style',
		description: 'Create a text style (defaults to Inter Regular)',
		parameters: {
			name: z.string(),
			...textStyleShape,
			paragraphSpacing: z.number().min(0).optional(),
			description: z.string().optional(),
		},
	},
	{
		name: 'create_effect_style',
		description: 'Create a shadow or blur style',
		parameters: {
			name: z.string(),
			effects: z.array(effectSchema).min(1),
			description: z.string().optional(),
		},
	},
	{
		name: 'apply_style',
		description: 'Apply a local style to a node as its fill, stroke, text, effect or grid style',
		parameters: {
			nodeId: nodeIdSchema,
			styleId: z.string(),
			target: z.enum(['fill', 'stroke', 'text', 'effect', 'grid']),
		},
	},
	{
		name: 'delete_style',
		description: 'Delete a local style',
		parameters: { styleId: z.string() },
	},
	{
		name: 'set_reactions',
		description: 'Set prototype interactions on a node, e.g. on click navigate to a frame with a smart-animate transition',
		parameters: {
			nodeId: nodeIdSchema,
			reactions: z.array(reactionSchema),
			append: z.boolean().optional().describe('Keep existing interactions; default replaces them'),
		},
	},
	{
		name: 'create_flow_starting_point',
		description: 'Mark a top-level frame as a prototype flow starting point',
		parameters: { nodeId: nodeIdSchema, name: z.string().optional() },
	},
	{
		name: 'get_node_owners',
		description:
			'Say which session made each node: the owner stamped on the node or its nearest stamped ancestor. Prompts from the Figma plugin panel about a node go to its owner.',
		parameters: { nodeIds: nodeIdsSchema },
	},
	{
		name: 'claim_nodes',
		description:
			'Make this session the owner of nodes (and, by inheritance, of their unstamped descendants), so prompts about them from the Figma plugin panel come here. Replaces any earlier owner.',
		parameters: { nodeIds: nodeIdsSchema },
	},
	{
		name: 'execute_plugin_code',
		description: [
			'Run JavaScript inside the Figma plugin as the body of an async function and return { result, plugin }. Use only when no dedicated tool fits; it can change or delete anything in the open file.',
			'In scope: `figma`, `args` (the args parameter plus any argsFiles) and `state`, an object kept between calls.',
			'The plugin runs with documentAccess "dynamic-page": sync getters such as instance.mainComponent, figma.getNodeById and figma.getStyleById throw, so use the async forms (getMainComponentAsync, getNodeByIdAsync, getStyleByIdAsync, figma.setCurrentPageAsync, page.loadAsync before reading another page).',
			'`state` and anything put on globalThis last until the plugin is closed or reloaded; plugin.restartedSinceLastCall in the result says whether that happened since the previous call.',
			'Syntax errors are reported with line and column before anything runs. A runtime error lists the nodes, styles, variables and collections created through figma.create* and figma.variables.create* before it; with rollback: true they are removed, except a created node that existing nodes were moved into. Clones, instances and edits to existing nodes are not tracked and never undone.',
		].join(' '),
		parameters: {
			code: z.string().describe('Function body, e.g. "return figma.currentPage.selection.map(n => n.name);"'),
			args: z.unknown().optional().describe('JSON value passed to the code as `args`; use it for data instead of inlining it in code'),
			argsFiles: z
				.record(z.string())
				.optional()
				.describe('Map of names to absolute file paths the server reads into args[name]; .json files are parsed, others passed as text. Files must be under the server working directory or the temp folder, unless TALK_TO_FIGMA_ARGS_ROOTS lists others'),
			rollback: z.boolean().optional().describe('On a runtime error, remove the nodes, styles and variables the code created'),
		},
		timeoutMs: 120_000,
	},
] as const satisfies readonly CommandDefinition[];

export type ExtendedFigmaCommand = (typeof EXTENDED_TOOL_DEFINITIONS)[number]['name'];

/**
 * Registers the fork's extra Figma tools. Each tool forwards its validated
 * arguments to the plugin command of the same name and returns the result as JSON.
 * The returned registry keeps the tools in step with the catalog the plugin announces.
 *
 * @param server MCP server to register the tools on.
 * @param sendCommandToFigma Transport to the Figma plugin.
 */
export function registerExtendedTools(server: McpServer, sendCommandToFigma: SendCatalogCommand): CatalogToolRegistry {
	const hooksByCommand = new Map([['execute_plugin_code', createExecutePluginCodeHooks()]]);
	const registry = new CatalogToolRegistry(server, sendCommandToFigma, hooksByCommand);
	registry.registerDefinitions(EXTENDED_TOOL_DEFINITIONS);
	return registry;
}
