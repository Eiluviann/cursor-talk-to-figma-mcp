// Records which session made each node, so a prompt about a selection can reach that session.

const OWNER_PLUGIN_DATA_KEY = 'talkToFigmaOwner';
const PAIRING_CODE_STORAGE_KEY = 'pairingCode';
/** Params key for the session that sent a command; a symbol, so JSON from the socket cannot set it. */
const REQUEST_OWNER = Symbol('requestOwner');
/** Params key for an array that commands push the ids of nodes they made to. */
const CREATED_NODE_SINK = Symbol('createdNodeSink');
const NODE_CREATING_COMMAND = /^(create_|clone_node$|combine_as_variants$|group_nodes$|boolean_operation$|flatten_nodes$)/;
const MAX_OWNER_FIELD_LENGTH = 500;

/**
 * Runs a command for a session and stamps that session on the nodes it made.
 * @param {string} command
 * @param {Record<string, unknown> | undefined} params
 * @param {unknown} owner The `owner` the MCP server sent with the command.
 * @returns {Promise<unknown>} The command's result.
 */
async function runOwnedCommand(command, params, owner) {
	const requestOwner = parseOwner(owner);
	const createdNodeIds = [];
	const ownedParams = Object.assign({}, params || {}, { [REQUEST_OWNER]: requestOwner, [CREATED_NODE_SINK]: createdNodeIds });
	let result;
	try {
		result = await handleCommand(command, ownedParams);
	} finally {
		// Also after a failure: execute_plugin_code without rollback leaves what it made in place.
		if (requestOwner !== undefined) await stampCommandOutput(command, result, createdNodeIds, requestOwner);
	}
	return result;
}

async function stampCommandOutput(command, result, createdNodeIds, owner) {
	try {
		const nodeIds = NODE_CREATING_COMMAND.test(command) ? collectResultNodeIds(result) : [];
		// A clone copies the plugin data of everything inside it; the clone belongs to whoever cloned it.
		if (command === 'clone_node') await clearDescendantOwners(nodeIds);
		await stampOwner([...createdNodeIds, ...nodeIds], owner);
	} catch (error) {
		// Ownership is a convenience; it must not turn a command that worked into a failure.
		console.error('Could not stamp node owners:', error);
	}
}

/**
 * Finds who made each node: the owner stamped on it or on its nearest stamped ancestor.
 * @param {{ nodeIds: string[] }} params
 * @returns {Promise<{ nodes: Array<{ id: string, name: string, type: string, owner?: { id: string, label: string }, ownerNodeId?: string }> }>}
 */
async function getNodeOwners(params) {
	if (!Array.isArray(params.nodeIds)) throw new Error('nodeIds must be an array');
	const nodes = [];
	for (const nodeId of params.nodeIds) {
		const node = await figma.getNodeByIdAsync(nodeId);
		if (!node) throw new Error(`Node not found: ${nodeId}`);
		nodes.push(describeNodeOwner(node));
	}
	return { nodes };
}

/**
 * Stamps the calling session on nodes, replacing any earlier owner, so prompts about them come to it.
 * @param {{ nodeIds: string[] }} params
 * @returns {Promise<{ claimed: string[], owner: { id: string, label: string } }>}
 */
async function claimNodes(params) {
	const owner = params[REQUEST_OWNER];
	if (owner === undefined) throw new Error('The relay did not recognise this MCP server as a session, so it cannot claim nodes. Check that the server and `bun socket` share ~/.talk-to-figma/pairing-code (or the same TALK_TO_FIGMA_HOME), then join the channel again');
	if (!Array.isArray(params.nodeIds) || params.nodeIds.length === 0) throw new Error('nodeIds must list at least one node');
	const claimed = await stampOwner(params.nodeIds, owner);
	return { claimed, owner };
}

/**
 * Describes the current selection and its owners for the plugin panel.
 * @returns {{ nodes: Array<object>, context: { fileName: string, pageId: string, pageName: string } }}
 */
function describeSelectionOwners() {
	return {
		nodes: figma.currentPage.selection.map(describeNodeOwner),
		context: { fileName: figma.root.name, pageId: figma.currentPage.id, pageName: figma.currentPage.name },
	};
}

/** @returns {Promise<string>} The pairing code saved for this Figma user, or ''. */
async function loadPairingCode() {
	const code = await figma.clientStorage.getAsync(PAIRING_CODE_STORAGE_KEY);
	return typeof code === 'string' ? code : '';
}

/** @param {unknown} code */
async function savePairingCode(code) {
	await figma.clientStorage.setAsync(PAIRING_CODE_STORAGE_KEY, typeof code === 'string' ? code.trim() : '');
}

function describeNodeOwner(node) {
	const description = { id: node.id, name: node.name, type: node.type };
	for (let current = node; current && current.type !== 'DOCUMENT'; current = current.parent) {
		const owner = readOwner(current);
		if (owner !== undefined) return Object.assign(description, { owner, ownerNodeId: current.id });
	}
	return description;
}

async function stampOwner(nodeIds, owner) {
	const stamped = [];
	const serializedOwner = JSON.stringify(owner);
	for (const nodeId of new Set(nodeIds)) {
		const node = typeof nodeId === 'string' ? await figma.getNodeByIdAsync(nodeId) : null;
		// Rolled-back or removed nodes, and ids of variables or styles, have no node to stamp.
		if (!node || node.removed || typeof node.setPluginData !== 'function') continue;
		node.setPluginData(OWNER_PLUGIN_DATA_KEY, serializedOwner);
		stamped.push(node.id);
	}
	return stamped;
}

async function clearDescendantOwners(nodeIds) {
	for (const nodeId of nodeIds) {
		const node = await figma.getNodeByIdAsync(nodeId);
		if (!node || typeof node.findAll !== 'function') continue;
		for (const descendant of node.findAll((candidate) => readOwner(candidate) !== undefined)) {
			descendant.setPluginData(OWNER_PLUGIN_DATA_KEY, '');
		}
	}
}

function readOwner(node) {
	if (typeof node.getPluginData !== 'function') return undefined;
	const stored = node.getPluginData(OWNER_PLUGIN_DATA_KEY);
	if (!stored) return undefined;
	try {
		return parseOwner(JSON.parse(stored));
	} catch {
		return undefined;
	}
}

function parseOwner(value) {
	if (!value || typeof value !== 'object') return undefined;
	const { id, label } = value;
	if (typeof id !== 'string' || id.length === 0 || id.length > MAX_OWNER_FIELD_LENGTH) return undefined;
	return { id, label: typeof label === 'string' ? label.slice(0, MAX_OWNER_FIELD_LENGTH) : id };
}

function collectResultNodeIds(result) {
	if (!result || typeof result !== 'object') return [];
	const ids = [];
	if (typeof result.id === 'string') ids.push(result.id);
	for (const key of ['ids', 'nodeIds']) {
		if (Array.isArray(result[key])) ids.push(...result[key].filter((id) => typeof id === 'string'));
	}
	for (const key of ['nodes', 'created', 'results']) {
		if (Array.isArray(result[key])) ids.push(...result[key].filter((entry) => entry && typeof entry.id === 'string').map((entry) => entry.id));
	}
	return ids;
}
