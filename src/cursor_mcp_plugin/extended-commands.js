
// ---------------------------------------------------------------------------
// Extended commands (fork): shapes, layers, pages, paints, effects, text,
// components, variables, styles, prototyping and a plugin-code escape hatch.
// Dispatched from the default branch of handleCommand.
// ---------------------------------------------------------------------------

const EXTENDED_COMMAND_HANDLERS = {
  describe_commands: describeCommands,
  create_ellipse: createEllipse,
  create_polygon: createPolygon,
  create_star: createStar,
  create_line: createLine,
  create_node_from_svg: createNodeFromSvg,
  boolean_operation: booleanOperation,
  flatten_nodes: flattenNodes,
  group_nodes: groupNodes,
  ungroup_node: ungroupNode,
  reorder_node: reorderNode,
  set_node_properties: setNodeProperties,
  set_constraints: setConstraints,
  get_pages: getPages,
  create_page: createPage,
  set_current_page: setCurrentPage,
  set_fills: setFills,
  set_effects: setEffects,
  set_stroke_properties: setStrokeProperties,
  set_text_properties: setTextProperties,
  get_available_fonts: getAvailableFonts,
  set_layout_grids: setLayoutGrids,
  create_component: createComponent,
  combine_as_variants: combineAsVariants,
  add_component_property: addComponentProperty,
  edit_component_property: editComponentProperty,
  delete_component_property: deleteComponentProperty,
  set_component_property_references: setComponentPropertyReferences,
  set_instance_properties: setInstanceProperties,
  get_component_info: getComponentInfo,
  swap_instance_component: swapInstanceComponent,
  detach_instance: detachInstance,
  get_local_variables: getLocalVariables,
  create_variable_collection: createVariableCollection,
  add_variable_mode: addVariableMode,
  create_variable: createVariable,
  set_variable_value: setVariableValue,
  delete_variable: deleteVariable,
  bind_variable: bindVariable,
  bind_paint_variable: bindPaintVariable,
  set_variable_mode_for_node: setVariableModeForNode,
  create_paint_style: createPaintStyle,
  create_text_style: createTextStyle,
  create_effect_style: createEffectStyle,
  apply_style: applyStyle,
  delete_style: deleteStyle,
  set_reactions: setReactions,
  create_flow_starting_point: createFlowStartingPoint,
  execute_plugin_code: executePluginCode,
  get_node_owners: getNodeOwners,
  claim_nodes: claimNodes,
};

// --- Shapes ----------------------------------------------------------------

async function createEllipse(params) {
  const ellipse = figma.createEllipse();
  await placeNewNode(ellipse, params, "Ellipse");
  if (params.arcData) {
    ellipse.arcData = {
      startingAngle: params.arcData.startingAngle ?? 0,
      endingAngle: params.arcData.endingAngle ?? 2 * Math.PI,
      innerRadius: params.arcData.innerRadius ?? 0,
    };
  }
  return summarizeNode(ellipse);
}

async function createPolygon(params) {
  const polygon = figma.createPolygon();
  if (params.pointCount !== undefined) polygon.pointCount = params.pointCount;
  await placeNewNode(polygon, params, "Polygon");
  return summarizeNode(polygon);
}

async function createStar(params) {
  const star = figma.createStar();
  if (params.pointCount !== undefined) star.pointCount = params.pointCount;
  if (params.innerRadius !== undefined) star.innerRadius = params.innerRadius;
  await placeNewNode(star, params, "Star");
  return summarizeNode(star);
}

async function createLine(params) {
  const { length = 100, rotation = 0, strokeColor, strokeWeight = 1 } = params;
  const line = figma.createLine();
  line.resize(length, 0);
  line.strokes = [solidPaint(strokeColor ?? "#000000")];
  line.strokeWeight = strokeWeight;
  await placeNewNode(line, { ...params, width: undefined, height: undefined }, "Line");
  line.rotation = rotation;
  return summarizeNode(line);
}

async function createNodeFromSvg(params) {
  if (!params.svg) throw new Error("Missing svg parameter");
  let frame;
  try {
    frame = figma.createNodeFromSvg(params.svg);
  } catch (error) {
    throw new Error(`Figma could not parse the SVG: ${error.message}`);
  }
  await placeNewNode(frame, { ...params, width: undefined, height: undefined }, "SVG");
  return summarizeNode(frame);
}

async function booleanOperation(params) {
  const { nodeIds, operation, name } = params;
  const nodes = await getNodesOrThrow(nodeIds);
  if (nodes.length < 2) throw new Error("A boolean operation needs at least two nodes");
  const parent = nodes[0].parent;
  const operations = {
    UNION: figma.union,
    SUBTRACT: figma.subtract,
    INTERSECT: figma.intersect,
    EXCLUDE: figma.exclude,
  };
  const operate = operations[operation];
  if (!operate) throw new Error(`Invalid operation: ${operation}. Use UNION, SUBTRACT, INTERSECT or EXCLUDE`);
  const result = operate.call(figma, nodes, parent);
  if (name) result.name = name;
  return summarizeNode(result);
}

async function flattenNodes(params) {
  const nodes = await getNodesOrThrow(params.nodeIds);
  const vector = figma.flatten(nodes, nodes[0].parent);
  if (params.name) vector.name = params.name;
  return summarizeNode(vector);
}

// --- Layers and pages --------------------------------------------------------

async function groupNodes(params) {
  const nodes = await getNodesOrThrow(params.nodeIds);
  const group = figma.group(nodes, nodes[0].parent);
  if (params.name) group.name = params.name;
  return summarizeNode(group);
}

async function ungroupNode(params) {
  const node = await getNodeOrThrow(params.nodeId);
  if (node.type !== "GROUP") throw new Error(`Node ${node.id} is a ${node.type}, not a GROUP`);
  const children = figma.ungroup(node);
  return { ungroupedChildren: children.map(summarizeNode) };
}

async function reorderNode(params) {
  const { nodeId, position, index } = params;
  const node = await getNodeOrThrow(nodeId);
  const parent = node.parent;
  if (!parent || !("insertChild" in parent)) throw new Error("Node has no reorderable parent");
  const currentIndex = parent.children.indexOf(node);
  const lastIndex = parent.children.length - 1;
  let targetIndex;
  if (index !== undefined) targetIndex = index;
  else if (position === "front") targetIndex = lastIndex;
  else if (position === "back") targetIndex = 0;
  else if (position === "forward") targetIndex = Math.min(currentIndex + 1, lastIndex);
  else if (position === "backward") targetIndex = Math.max(currentIndex - 1, 0);
  else throw new Error("Provide position (front, back, forward, backward) or index");
  // insertChild counts the node's own slot, so moving up needs one more step.
  parent.insertChild(targetIndex > currentIndex ? targetIndex + 1 : targetIndex, node);
  return { id: node.id, name: node.name, index: parent.children.indexOf(node), siblingCount: parent.children.length };
}

const SETTABLE_NODE_PROPERTIES = [
  "visible",
  "locked",
  "opacity",
  "blendMode",
  "rotation",
  "isMask",
  "clipsContent",
  "cornerSmoothing",
  "topLeftRadius",
  "topRightRadius",
  "bottomLeftRadius",
  "bottomRightRadius",
  "layoutWrap",
  "counterAxisSpacing",
  "counterAxisAlignContent",
  "layoutPositioning",
  "strokesIncludedInLayout",
  "itemReverseZIndex",
  "layoutGrow",
  "layoutAlign",
  "minWidth",
  "maxWidth",
  "minHeight",
  "maxHeight",
  "x",
  "y",
];

async function setNodeProperties(params) {
  const node = await getNodeOrThrow(params.nodeId);
  const properties = params.properties || {};
  const applied = {};
  const failed = {};
  for (const [key, value] of Object.entries(properties)) {
    if (SETTABLE_NODE_PROPERTIES.indexOf(key) === -1) {
      failed[key] = "Not a settable property";
      continue;
    }
    if (!(key in node)) {
      failed[key] = `Not supported on ${node.type}`;
      continue;
    }
    try {
      node[key] = value;
      applied[key] = node[key];
    } catch (error) {
      failed[key] = error.message;
    }
  }
  return { id: node.id, name: node.name, applied, failed };
}

async function setConstraints(params) {
  const node = await getNodeOrThrow(params.nodeId);
  if (!("constraints" in node)) throw new Error(`${node.type} does not support constraints`);
  node.constraints = {
    horizontal: params.horizontal ?? node.constraints.horizontal,
    vertical: params.vertical ?? node.constraints.vertical,
  };
  return { id: node.id, name: node.name, constraints: node.constraints };
}

async function getPages() {
  return {
    currentPageId: figma.currentPage.id,
    pages: figma.root.children.map((page) => ({ id: page.id, name: page.name })),
  };
}

async function createPage(params) {
  const page = figma.createPage();
  if (params.name) page.name = params.name;
  if (params.switchTo) await figma.setCurrentPageAsync(page);
  return { id: page.id, name: page.name, isCurrent: figma.currentPage.id === page.id };
}

async function setCurrentPage(params) {
  const page = await getNodeOrThrow(params.pageId);
  if (page.type !== "PAGE") throw new Error(`Node ${page.id} is a ${page.type}, not a PAGE`);
  await figma.setCurrentPageAsync(page);
  return { id: page.id, name: page.name };
}

// --- Paints, effects, strokes, text, grids ----------------------------------

async function setFills(params) {
  const { nodeId, paints, target = "fills" } = params;
  const node = await getNodeOrThrow(nodeId);
  if (!(target in node)) throw new Error(`${node.type} does not support ${target}`);
  node[target] = (paints || []).map(buildPaint);
  return { id: node.id, name: node.name, target, paintCount: node[target].length };
}

async function setEffects(params) {
  const node = await getNodeOrThrow(params.nodeId);
  if (!("effects" in node)) throw new Error(`${node.type} does not support effects`);
  node.effects = (params.effects || []).map(buildEffect);
  return { id: node.id, name: node.name, effects: node.effects.map((effect) => effect.type) };
}

async function setStrokeProperties(params) {
  const node = await getNodeOrThrow(params.nodeId);
  if (!("strokeWeight" in node)) throw new Error(`${node.type} does not support strokes`);
  const keys = [
    "strokeWeight",
    "strokeAlign",
    "dashPattern",
    "strokeCap",
    "strokeJoin",
    "strokeMiterLimit",
    "strokeTopWeight",
    "strokeRightWeight",
    "strokeBottomWeight",
    "strokeLeftWeight",
  ];
  const applied = {};
  const failed = {};
  for (const key of keys) {
    if (params[key] === undefined) continue;
    try {
      node[key] = params[key];
      applied[key] = node[key];
    } catch (error) {
      failed[key] = error.message;
    }
  }
  if (params.strokeColor !== undefined) {
    node.strokes = [solidPaint(params.strokeColor)];
    applied.strokeColor = params.strokeColor;
  }
  return { id: node.id, name: node.name, applied, failed };
}

async function setTextProperties(params) {
  const node = await getNodeOrThrow(params.nodeId);
  if (node.type !== "TEXT") throw new Error(`Node ${node.id} is a ${node.type}, not TEXT`);
  const hasRange = params.start !== undefined || params.end !== undefined;
  const start = params.start ?? 0;
  const end = params.end ?? node.characters.length;
  if (hasRange && !(start < end && end <= node.characters.length)) {
    throw new Error(`Invalid range ${start}-${end}: need start < end <= ${node.characters.length}`);
  }

  await loadFontsOfTextNode(node);
  const fontName = await resolveFontName(node, params, hasRange ? start : undefined);
  if (fontName) await figma.loadFontAsync(fontName);

  const rangeSetters = {
    fontName: (value) => node.setRangeFontName(start, end, value),
    fontSize: (value) => node.setRangeFontSize(start, end, value),
    lineHeight: (value) => node.setRangeLineHeight(start, end, value),
    letterSpacing: (value) => node.setRangeLetterSpacing(start, end, value),
    textCase: (value) => node.setRangeTextCase(start, end, value),
    textDecoration: (value) => node.setRangeTextDecoration(start, end, value),
    fills: (value) => node.setRangeFills(start, end, value),
  };
  const values = {
    fontName,
    fontSize: params.fontSize,
    lineHeight: params.lineHeight !== undefined ? toLineHeight(params.lineHeight) : undefined,
    letterSpacing: params.letterSpacing !== undefined ? toLetterSpacing(params.letterSpacing) : undefined,
    textCase: params.textCase,
    textDecoration: params.textDecoration,
    fills: params.color !== undefined ? [solidPaint(params.color)] : undefined,
  };
  const applied = [];
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined) continue;
    if (hasRange) rangeSetters[key](value);
    else node[key] = value;
    applied.push(key);
  }

  const nodeOnlyKeys = [
    "textAlignHorizontal",
    "textAlignVertical",
    "textAutoResize",
    "paragraphSpacing",
    "paragraphIndent",
    "textTruncation",
    "maxLines",
  ];
  for (const key of nodeOnlyKeys) {
    if (params[key] === undefined) continue;
    node[key] = params[key];
    applied.push(key);
  }
  return { id: node.id, name: node.name, applied, range: hasRange ? { start, end } : undefined };
}

async function getAvailableFonts(params) {
  const query = (params.query || "").toLowerCase();
  const limit = params.limit ?? 50;
  const fonts = await figma.listAvailableFontsAsync();
  const stylesByFamily = new Map();
  for (const font of fonts) {
    const family = font.fontName.family;
    if (query && family.toLowerCase().indexOf(query) === -1) continue;
    if (!stylesByFamily.has(family)) stylesByFamily.set(family, []);
    stylesByFamily.get(family).push(font.fontName.style);
  }
  const families = Array.from(stylesByFamily.entries())
    .slice(0, limit)
    .map(([family, styles]) => ({ family, styles }));
  return { totalFamilies: stylesByFamily.size, families };
}

async function setLayoutGrids(params) {
  const node = await getNodeOrThrow(params.nodeId);
  if (!("layoutGrids" in node)) throw new Error(`${node.type} does not support layout grids`);
  node.layoutGrids = (params.grids || []).map(buildLayoutGrid);
  return { id: node.id, name: node.name, gridCount: node.layoutGrids.length };
}

// --- Components --------------------------------------------------------------

async function createComponent(params) {
  let component;
  if (params.nodeId) {
    const node = await getNodeOrThrow(params.nodeId);
    component = figma.createComponentFromNode(node);
  } else {
    component = figma.createComponent();
    await placeNewNode(component, params, "Component");
  }
  if (params.name) component.name = params.name;
  if (params.description !== undefined) component.description = params.description;
  return { ...summarizeNode(component), key: component.key };
}

async function combineAsVariants(params) {
  const components = await getNodesOrThrow(params.componentIds);
  const notComponents = components.filter((node) => node.type !== "COMPONENT");
  if (notComponents.length > 0) {
    throw new Error(`Not components: ${notComponents.map((node) => node.id).join(", ")}`);
  }
  const parent = params.parentId ? await getNodeOrThrow(params.parentId) : components[0].parent;
  const componentSet = figma.combineAsVariants(components, parent);
  if (params.name) componentSet.name = params.name;
  return {
    ...summarizeNode(componentSet),
    variants: componentSet.children.map((child) => ({ id: child.id, name: child.name })),
  };
}

async function addComponentProperty(params) {
  const node = await getComponentOrSetOrThrow(params.componentId);
  const options = params.preferredValues ? { preferredValues: params.preferredValues } : undefined;
  const propertyKey = node.addComponentProperty(params.name, params.type, params.defaultValue, options);
  return { componentId: node.id, propertyKey, definitions: node.componentPropertyDefinitions };
}

async function editComponentProperty(params) {
  const node = await getComponentOrSetOrThrow(params.componentId);
  const newValues = {};
  if (params.newName !== undefined) newValues.name = params.newName;
  if (params.defaultValue !== undefined) newValues.defaultValue = params.defaultValue;
  const propertyKey = node.editComponentProperty(resolvePropertyKey(node.componentPropertyDefinitions, params.propertyName), newValues);
  return { componentId: node.id, propertyKey, definitions: node.componentPropertyDefinitions };
}

async function deleteComponentProperty(params) {
  const node = await getComponentOrSetOrThrow(params.componentId);
  node.deleteComponentProperty(resolvePropertyKey(node.componentPropertyDefinitions, params.propertyName));
  return { componentId: node.id, definitions: node.componentPropertyDefinitions };
}

async function setComponentPropertyReferences(params) {
  const node = await getNodeOrThrow(params.nodeId);
  const owner = findOwningComponentDefinitions(node);
  const references = {};
  for (const [field, nameOrKey] of Object.entries(params.references || {})) {
    references[field] = owner ? resolvePropertyKey(owner.componentPropertyDefinitions, nameOrKey) : nameOrKey;
  }
  node.componentPropertyReferences = {
    ...(node.componentPropertyReferences || {}),
    ...references,
  };
  return { id: node.id, name: node.name, references: node.componentPropertyReferences };
}

async function setInstanceProperties(params) {
  const instance = await getInstanceOrThrow(params.instanceId);
  instance.setProperties(resolveInstanceProperties(instance, params.properties || {}));
  const mainComponent = await instance.getMainComponentAsync();
  return {
    id: instance.id,
    name: instance.name,
    mainComponentName: mainComponent ? mainComponent.name : undefined,
    componentProperties: instance.componentProperties,
  };
}

async function getComponentInfo(params) {
  const node = await getNodeOrThrow(params.nodeId);
  if (node.type === "INSTANCE") return await describeInstance(node);
  if (node.type !== "COMPONENT" && node.type !== "COMPONENT_SET") {
    throw new Error(`Node ${node.id} is a ${node.type}, not a COMPONENT, COMPONENT_SET or INSTANCE`);
  }
  const set = node.type === "COMPONENT" && node.parent && node.parent.type === "COMPONENT_SET" ? node.parent : null;
  const definitionsOwner = set || node;
  return {
    id: node.id,
    type: node.type,
    name: node.name,
    key: node.key,
    description: node.description,
    componentSetId: set ? set.id : undefined,
    properties: describePropertyDefinitions(definitionsOwner.componentPropertyDefinitions),
    variants:
      node.type === "COMPONENT_SET"
        ? node.children.map((variant) => ({ id: variant.id, name: variant.name, variantProperties: variant.variantProperties }))
        : undefined,
    defaultVariantId: node.type === "COMPONENT_SET" ? node.defaultVariant.id : undefined,
    variantProperties: node.type === "COMPONENT" ? node.variantProperties : undefined,
    propertyLinks: describePropertyLinks(node.type === "COMPONENT_SET" ? node.defaultVariant : node),
  };
}

async function swapInstanceComponent(params) {
  const instance = await getInstanceOrThrow(params.instanceId);
  const component = await getNodeOrThrow(params.componentId);
  if (component.type !== "COMPONENT") throw new Error(`Node ${component.id} is a ${component.type}, not a COMPONENT`);
  instance.swapComponent(component);
  return { id: instance.id, name: instance.name, mainComponentId: component.id };
}

async function detachInstance(params) {
  const instance = await getInstanceOrThrow(params.instanceId);
  const frame = instance.detachInstance();
  return summarizeNode(frame);
}

// --- Variables ---------------------------------------------------------------

async function getLocalVariables(params) {
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  const variables = await figma.variables.getLocalVariablesAsync();
  const selectedCollections = params.collectionId
    ? collections.filter((collection) => collection.id === params.collectionId)
    : collections;
  return {
    collections: selectedCollections.map((collection) => ({
      id: collection.id,
      name: collection.name,
      defaultModeId: collection.defaultModeId,
      modes: collection.modes,
      variables: variables
        .filter((variable) => variable.variableCollectionId === collection.id)
        .map(describeVariable),
    })),
  };
}

async function createVariableCollection(params) {
  const collection = figma.variables.createVariableCollection(params.name);
  const modeNames = params.modes || [];
  if (modeNames.length > 0) {
    collection.renameMode(collection.defaultModeId, modeNames[0]);
    for (const modeName of modeNames.slice(1)) {
      try {
        collection.addMode(modeName);
      } catch (error) {
        throw new Error(`Created collection ${collection.id} but could not add mode "${modeName}" (your plan may limit modes): ${error.message}`);
      }
    }
  }
  return { id: collection.id, name: collection.name, modes: collection.modes };
}

async function addVariableMode(params) {
  const collection = await getCollectionOrThrow(params.collectionId);
  const modeId = collection.addMode(params.name);
  return { collectionId: collection.id, modeId, modes: collection.modes };
}

async function createVariable(params) {
  const collection = await getCollectionOrThrow(params.collectionId);
  const variable = figma.variables.createVariable(params.name, collection, params.type);
  if (params.description !== undefined) variable.description = params.description;
  if (params.scopes) variable.scopes = params.scopes;
  for (const [modeKey, value] of Object.entries(params.values || {})) {
    const modeId = resolveModeId(collection, modeKey);
    variable.setValueForMode(modeId, await toVariableValue(value, variable.resolvedType));
  }
  return describeVariable(variable);
}

async function setVariableValue(params) {
  const variable = await getVariableOrThrow(params.variableId);
  const collection = await getCollectionOrThrow(variable.variableCollectionId);
  const modeId = resolveModeId(collection, params.mode ?? collection.defaultModeId);
  variable.setValueForMode(modeId, await toVariableValue(params.value, variable.resolvedType));
  return describeVariable(variable);
}

async function deleteVariable(params) {
  const variable = await getVariableOrThrow(params.variableId);
  const name = variable.name;
  variable.remove();
  return { id: params.variableId, name, deleted: true };
}

async function bindVariable(params) {
  const node = await getNodeOrThrow(params.nodeId);
  const variable = params.variableId ? await getVariableOrThrow(params.variableId) : null;
  if (node.type === "TEXT") await loadFontsOfTextNode(node);
  node.setBoundVariable(params.field, variable);
  return { id: node.id, name: node.name, field: params.field, variableId: variable ? variable.id : null };
}

async function bindPaintVariable(params) {
  const { target = "fills", paintIndex = 0 } = params;
  const node = await getNodeOrThrow(params.nodeId);
  if (!(target in node)) throw new Error(`${node.type} does not support ${target}`);
  const variable = await getVariableOrThrow(params.variableId);
  const paints = node[target].slice();
  if (paintIndex > paints.length) throw new Error(`paintIndex ${paintIndex} is past the end of ${paints.length} ${target}`);
  const basePaint = paints[paintIndex] ?? solidPaint("#000000");
  if (basePaint.type !== "SOLID") throw new Error(`Paint ${paintIndex} is ${basePaint.type}; only SOLID paints can bind a color variable`);
  paints[paintIndex] = figma.variables.setBoundVariableForPaint(basePaint, "color", variable);
  node[target] = paints;
  return { id: node.id, name: node.name, target, paintIndex, variableId: variable.id };
}

async function setVariableModeForNode(params) {
  const node = await getNodeOrThrow(params.nodeId);
  const collection = await getCollectionOrThrow(params.collectionId);
  node.setExplicitVariableModeForCollection(collection, resolveModeId(collection, params.mode));
  return { id: node.id, name: node.name, explicitVariableModes: node.explicitVariableModes };
}

// --- Styles ------------------------------------------------------------------

async function createPaintStyle(params) {
  const style = figma.createPaintStyle();
  style.name = params.name;
  style.paints = (params.paints || []).map(buildPaint);
  if (params.description !== undefined) style.description = params.description;
  return { id: style.id, name: style.name, key: style.key };
}

async function createTextStyle(params) {
  const fontName = { family: params.fontFamily || "Inter", style: params.fontStyle || "Regular" };
  await figma.loadFontAsync(fontName);
  const style = figma.createTextStyle();
  style.name = params.name;
  style.fontName = fontName;
  if (params.fontSize !== undefined) style.fontSize = params.fontSize;
  if (params.lineHeight !== undefined) style.lineHeight = toLineHeight(params.lineHeight);
  if (params.letterSpacing !== undefined) style.letterSpacing = toLetterSpacing(params.letterSpacing);
  if (params.textCase !== undefined) style.textCase = params.textCase;
  if (params.textDecoration !== undefined) style.textDecoration = params.textDecoration;
  if (params.paragraphSpacing !== undefined) style.paragraphSpacing = params.paragraphSpacing;
  if (params.description !== undefined) style.description = params.description;
  return { id: style.id, name: style.name, key: style.key, fontName };
}

async function createEffectStyle(params) {
  const style = figma.createEffectStyle();
  style.name = params.name;
  style.effects = (params.effects || []).map(buildEffect);
  if (params.description !== undefined) style.description = params.description;
  return { id: style.id, name: style.name, key: style.key };
}

async function applyStyle(params) {
  const node = await getNodeOrThrow(params.nodeId);
  const setters = {
    fill: "setFillStyleIdAsync",
    stroke: "setStrokeStyleIdAsync",
    text: "setTextStyleIdAsync",
    effect: "setEffectStyleIdAsync",
    grid: "setGridStyleIdAsync",
  };
  const setterName = setters[params.target];
  if (!setterName) throw new Error(`Invalid target: ${params.target}`);
  if (typeof node[setterName] !== "function") throw new Error(`${node.type} cannot take a ${params.target} style`);
  if (params.target === "text") {
    await loadFontsOfTextNode(node);
    // The style's font must be loaded too, or Figma rejects the change.
    const style = await figma.getStyleByIdAsync(params.styleId);
    if (!style || style.type !== "TEXT") throw new Error(`Text style not found: ${params.styleId}`);
    await figma.loadFontAsync(style.fontName);
  }
  await node[setterName](params.styleId);
  return { id: node.id, name: node.name, target: params.target, styleId: params.styleId };
}

async function deleteStyle(params) {
  const style = await figma.getStyleByIdAsync(params.styleId);
  if (!style) throw new Error(`Style not found: ${params.styleId}`);
  const name = style.name;
  style.remove();
  return { id: params.styleId, name, deleted: true };
}

// --- Prototyping -------------------------------------------------------------

async function setReactions(params) {
  const node = await getNodeOrThrow(params.nodeId);
  if (!("reactions" in node)) throw new Error(`${node.type} does not support prototype reactions`);
  const newReactions = (params.reactions || []).map(buildReaction);
  // Reactions read back may carry the deprecated `action` next to `actions`; Figma rejects both together.
  const existingReactions = params.append ? node.reactions.map(withoutDeprecatedAction) : [];
  const reactions = existingReactions.concat(newReactions);
  if (typeof node.setReactionsAsync === "function") await node.setReactionsAsync(reactions);
  else node.reactions = reactions;
  return { id: node.id, name: node.name, reactionCount: node.reactions.length };
}

function withoutDeprecatedAction(reaction) {
  if (!("action" in reaction) || !reaction.actions) return reaction;
  const copy = Object.assign({}, reaction);
  delete copy.action;
  return copy;
}

async function createFlowStartingPoint(params) {
  const node = await getNodeOrThrow(params.nodeId);
  const page = findPageOf(node);
  const existing = page.flowStartingPoints.filter((flow) => flow.nodeId !== node.id);
  page.flowStartingPoints = existing.concat([{ nodeId: node.id, name: params.name || node.name }]);
  return { pageId: page.id, flowStartingPoints: page.flowStartingPoints };
}

// --- Escape hatch --------------------------------------------------------------

// Identifies this run of the plugin, so callers can tell when globalThis and
// pluginCodeState were reset by a reload.
const PLUGIN_SESSION = {
  id: Math.random().toString(36).slice(2, 10) + Date.now().toString(36),
  startedAt: new Date().toISOString(),
};

// Passed to every execute_plugin_code call as `state`; lives until the plugin closes or reloads.
const pluginCodeState = {};

async function executePluginCode(params) {
  if (!params.code) throw new Error("Missing code parameter");
  const run = compilePluginCode(params.code);
  const tracker = createCreationTracker();
  // Read by runOwnedCommand to stamp the calling session on what the code made; rolled-back nodes are skipped there.
  const createdNodeSink = params[CREATED_NODE_SINK];
  const reportCreatedNodes = () => {
    if (Array.isArray(createdNodeSink)) createdNodeSink.push(...tracker.created.nodes.map((node) => node.id));
  };
  let result;
  try {
    result = await run(tracker.figma, params.args === undefined ? {} : params.args, pluginCodeState);
  } catch (error) {
    reportCreatedNodes();
    const created = listStillPresent(tracker.created);
    const rollback = params.rollback ? await removeCreated(created, tracker.createdNodeIds) : undefined;
    throw new Error(describePluginCodeError(error, created, rollback));
  }
  reportCreatedNodes();
  // Serialized outside the try: a result that cannot be serialized is not a reason to roll back.
  return { result: toSerializable(result), plugin: PLUGIN_SESSION };
}

function compilePluginCode(code) {
  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
  try {
    return new AsyncFunction("figma", "args", "state", code);
  } catch (error) {
    throw new Error(`Code did not compile: ${describeThrown(error)}${describeErrorLocation(error)}`);
  }
}

// Records only what this call makes through figma.create* and figma.variables.create*,
// so nodes, styles and variables made elsewhere, or before the call, are never rolled back.
// createComponentFromNode is left out: it converts an existing node.
function createCreationTracker() {
  const created = { nodes: [], styles: [], variables: [], collections: [] };
  // Ids of every node made in this call, including the descendants createNodeFromSvg makes,
  // so rollback can tell a created container that now holds existing nodes.
  const createdNodeIds = new Set();
  const recordCreated = (methodName, value) => {
    if (!value || typeof value !== "object" || typeof value.remove !== "function") return value;
    if (methodName === "createVariable") created.variables.push(value);
    else if (methodName === "createVariableCollection") created.collections.push(value);
    else if ("parent" in value) {
      created.nodes.push(value);
      createdNodeIds.add(value.id);
      if (typeof value.findAll === "function") for (const descendant of value.findAll()) createdNodeIds.add(descendant.id);
    } else if (methodName.endsWith("Style")) created.styles.push(value);
    return value;
  };
  const trackedVariables = createTrackingProxy(figma.variables, recordCreated, {});
  const trackedFigma = createTrackingProxy(figma, recordCreated, { variables: trackedVariables });
  return { figma: trackedFigma, created, createdNodeIds };
}

// The target is an empty object: figma's own properties are non-configurable, and a
// proxy over figma itself may not return a wrapped function for them.
function createTrackingProxy(source, recordCreated, replacements) {
  return new Proxy({}, {
    get(_target, property) {
      if (Object.prototype.hasOwnProperty.call(replacements, property)) return replacements[property];
      const value = Reflect.get(source, property, source);
      if (typeof value !== "function") return value;
      const isFactory = typeof property === "string" && property.startsWith("create") && property !== "createComponentFromNode";
      if (!isFactory) return value.bind(source);
      return (...callArguments) => {
        const made = value.apply(source, callArguments);
        if (made && typeof made.then === "function") return made.then((resolved) => recordCreated(property, resolved));
        return recordCreated(property, made);
      };
    },
    set(_target, property, value) {
      return Reflect.set(source, property, value, source);
    },
    has(_target, property) {
      return property in source;
    },
  });
}

function listStillPresent(created) {
  return {
    nodes: created.nodes.filter((node) => !node.removed),
    styles: created.styles,
    variables: created.variables,
    collections: created.collections,
  };
}

// A created node that now holds a node made before the call, moved in by the code,
// is kept: removing it would delete that node too. Variables go before their collections,
// and objects are removed directly: the async id lookups can fail on a slow connection.
async function removeCreated(created, createdNodeIds) {
  const keptIds = [];
  const failedIds = [];
  for (const node of created.nodes) {
    if (node.removed) continue;
    const holdsExistingNode =
      typeof node.findAll === "function" && node.findAll((descendant) => !createdNodeIds.has(descendant.id)).length > 0;
    if (holdsExistingNode) {
      keptIds.push(node.id);
      continue;
    }
    try {
      node.remove();
    } catch (error) {
      failedIds.push(`${node.id} (${describeThrown(error)})`);
    }
  }
  for (const item of [...created.styles, ...created.variables, ...created.collections]) {
    try {
      item.remove();
    } catch (error) {
      // The code may already have removed what it created.
      if (!/does not exist|already removed/i.test(describeThrown(error))) failedIds.push(`${item.id} (${describeThrown(error)})`);
    }
  }
  return { keptIds, failedIds };
}

function describePluginCodeError(error, created, rollback) {
  const lines = [describeThrown(error) + describeErrorLocation(error)];
  const createdParts = [
    created.nodes.length ? `nodes ${created.nodes.map((node) => node.id).join(", ")}` : "",
    created.styles.length ? `styles ${created.styles.map((style) => style.id).join(", ")}` : "",
    created.variables.length ? `variables ${created.variables.map((variable) => variable.id).join(", ")}` : "",
    created.collections.length ? `collections ${created.collections.map((collection) => collection.id).join(", ")}` : "",
  ].filter(Boolean);
  if (createdParts.length === 0) {
    lines.push("Nothing was created through figma.create* before the error.");
  } else if (rollback) {
    lines.push(`Created before the error: ${createdParts.join("; ")}. Rolled back; edits to existing nodes were not undone.`);
    if (rollback.keptIds.length) {
      lines.push(`Kept, because they hold nodes this call did not make through figma.create* (moved in, cloned or instances): nodes ${rollback.keptIds.join(", ")}.`);
    }
    if (rollback.failedIds.length) lines.push(`Could not remove: ${rollback.failedIds.join(", ")}.`);
  } else {
    lines.push(`Created before the error and left in place: ${createdParts.join("; ")}. Pass rollback: true to remove them on error.`);
  }
  return lines.join("\n");
}

function describeThrown(error) {
  if (error instanceof Error) return `${error.name}: ${error.message}`;
  return `Thrown value: ${String(error)}`;
}

// The sandbox reports the caller's code as "<input>:line:column", counting the lines
// the Function constructor adds before the body, so map that frame back to body lines.
function describeErrorLocation(error) {
  if (!error || typeof error !== "object" || typeof error.stack !== "string") return "";
  const inputFrame = /<input>:(\d+):(\d+)/.exec(error.stack);
  if (!inputFrame) return "";
  const line = Number(inputFrame[1]) - FUNCTION_BODY_LINE_OFFSET;
  return line >= 1 ? ` (line ${line}, column ${inputFrame[2]})` : "";
}

const FUNCTION_BODY_LINE_OFFSET = measureFunctionBodyLineOffset();

function measureFunctionBodyLineOffset() {
  try {
    new Function("figma", "args", "state", "throw new Error()")();
  } catch (error) {
    const inputFrame = typeof error.stack === "string" ? /<input>:(\d+):\d+/.exec(error.stack) : null;
    if (inputFrame) return Number(inputFrame[1]) - 1;
  }
  return 0;
}

// --- Helpers -------------------------------------------------------------------

async function getNodeOrThrow(nodeId) {
  if (!nodeId) throw new Error("Missing node ID");
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) throw new Error(`Node not found with ID: ${nodeId}`);
  return node;
}

async function getNodesOrThrow(nodeIds) {
  if (!Array.isArray(nodeIds) || nodeIds.length === 0) throw new Error("Missing nodeIds");
  return Promise.all(nodeIds.map(getNodeOrThrow));
}

async function getInstanceOrThrow(instanceId) {
  const node = await getNodeOrThrow(instanceId);
  if (node.type !== "INSTANCE") throw new Error(`Node ${node.id} is a ${node.type}, not an INSTANCE`);
  return node;
}

async function describeInstance(instance) {
  const mainComponent = await instance.getMainComponentAsync();
  const set = mainComponent && mainComponent.parent && mainComponent.parent.type === "COMPONENT_SET" ? mainComponent.parent : null;
  return {
    id: instance.id,
    type: instance.type,
    name: instance.name,
    mainComponentId: mainComponent ? mainComponent.id : undefined,
    mainComponentName: mainComponent ? mainComponent.name : undefined,
    componentSetId: set ? set.id : undefined,
    componentProperties: instance.componentProperties,
    nestedInstances: instance
      .findAllWithCriteria({ types: ["INSTANCE"] })
      .map((nested) => ({ id: nested.id, name: nested.name, isExposed: nested.isExposedInstance === true })),
  };
}

function describePropertyDefinitions(definitions) {
  return Object.entries(definitions).map(([key, definition]) => ({
    key,
    name: key.split("#")[0],
    type: definition.type,
    defaultValue: definition.defaultValue,
    variantOptions: definition.variantOptions,
  }));
}

// Lists which layers use which properties, so an agent can see what each property drives.
function describePropertyLinks(component) {
  const links = [];
  const layers = component.findAll((layer) => layer.componentPropertyReferences);
  for (const layer of layers) {
    for (const [field, key] of Object.entries(layer.componentPropertyReferences)) {
      links.push({ layerId: layer.id, layerName: layer.name, field, propertyKey: key });
    }
  }
  return links;
}

function findOwningComponentDefinitions(node) {
  let current = node.parent;
  while (current && current.type !== "COMPONENT" && current.type !== "PAGE") current = current.parent;
  if (!current || current.type !== "COMPONENT") return null;
  return current.parent && current.parent.type === "COMPONENT_SET" ? current.parent : current;
}

// Accepts a property's full key ("Label#1:4") or its plain name ("Label").
function resolvePropertyKey(definitions, nameOrKey) {
  if (Object.prototype.hasOwnProperty.call(definitions, nameOrKey)) return nameOrKey;
  const matches = Object.keys(definitions).filter((key) => key.split("#")[0] === nameOrKey);
  if (matches.length > 1) throw new Error(`Property name "${nameOrKey}" is ambiguous: ${matches.join(", ")}`);
  return matches.length === 1 ? matches[0] : nameOrKey;
}

function resolveInstanceProperties(instance, properties) {
  const resolved = {};
  for (const [nameOrKey, value] of Object.entries(properties)) {
    resolved[resolvePropertyKey(instance.componentProperties, nameOrKey)] = value;
  }
  return resolved;
}

async function getComponentOrSetOrThrow(componentId) {
  const node = await getNodeOrThrow(componentId);
  if (node.type !== "COMPONENT" && node.type !== "COMPONENT_SET") {
    throw new Error(`Node ${node.id} is a ${node.type}, not a COMPONENT or COMPONENT_SET`);
  }
  return node;
}

async function getVariableOrThrow(variableId) {
  const variable = await figma.variables.getVariableByIdAsync(variableId);
  if (!variable) throw new Error(`Variable not found: ${variableId}`);
  return variable;
}

async function getCollectionOrThrow(collectionId) {
  const collection = await figma.variables.getVariableCollectionByIdAsync(collectionId);
  if (!collection) throw new Error(`Variable collection not found: ${collectionId}`);
  return collection;
}

function resolveModeId(collection, modeIdOrName) {
  const mode = collection.modes.find((candidate) => candidate.modeId === modeIdOrName || candidate.name === modeIdOrName);
  if (!mode) {
    throw new Error(`Mode "${modeIdOrName}" not in collection ${collection.name}; modes: ${collection.modes.map((candidate) => candidate.name).join(", ")}`);
  }
  return mode.modeId;
}

async function toVariableValue(value, resolvedType) {
  if (value && typeof value === "object" && value.aliasVariableId) {
    const target = await getVariableOrThrow(value.aliasVariableId);
    return figma.variables.createVariableAlias(target);
  }
  if (resolvedType === "COLOR") return parseColor(value);
  return value;
}

function describeVariable(variable) {
  const valuesByMode = {};
  for (const [modeId, value] of Object.entries(variable.valuesByMode)) {
    if (value && typeof value === "object" && value.type === "VARIABLE_ALIAS") valuesByMode[modeId] = { aliasVariableId: value.id };
    else if (variable.resolvedType === "COLOR") valuesByMode[modeId] = rgbaToHex(value);
    else valuesByMode[modeId] = value;
  }
  return {
    id: variable.id,
    name: variable.name,
    type: variable.resolvedType,
    collectionId: variable.variableCollectionId,
    description: variable.description,
    scopes: variable.scopes,
    valuesByMode,
  };
}

async function placeNewNode(node, params, defaultName) {
  node.name = params.name || defaultName;
  if (params.width !== undefined || params.height !== undefined) {
    node.resize(params.width ?? node.width, params.height ?? node.height);
  }
  if (params.fillColor !== undefined && "fills" in node) node.fills = [solidPaint(params.fillColor)];
  if (params.parentId) {
    const parent = await getNodeOrThrow(params.parentId);
    if (!("appendChild" in parent)) throw new Error(`Parent ${parent.id} cannot contain children`);
    parent.appendChild(node);
  } else {
    figma.currentPage.appendChild(node);
  }
  if (params.x !== undefined) node.x = params.x;
  if (params.y !== undefined) node.y = params.y;
}

function summarizeNode(node) {
  return {
    id: node.id,
    name: node.name,
    type: node.type,
    x: "x" in node ? node.x : undefined,
    y: "y" in node ? node.y : undefined,
    width: "width" in node ? node.width : undefined,
    height: "height" in node ? node.height : undefined,
    parentId: node.parent ? node.parent.id : undefined,
  };
}

function findPageOf(node) {
  let current = node;
  while (current && current.type !== "PAGE") current = current.parent;
  if (!current) throw new Error(`Node ${node.id} is not on a page`);
  return current;
}

// Accepts "#RGB", "#RGBA", "#RRGGBB", "#RRGGBBAA" or { r, g, b, a } with 0-1 channels.
function parseColor(color) {
  if (typeof color === "string") {
    let hex = color.trim().replace(/^#/, "");
    if (hex.length === 3 || hex.length === 4) hex = hex.split("").map((digit) => digit + digit).join("");
    if (!/^[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/.test(hex)) throw new Error(`Invalid hex color: ${color}`);
    const channel = (offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return { r: channel(0), g: channel(2), b: channel(4), a: hex.length === 8 ? channel(6) : 1 };
  }
  if (color && typeof color === "object" && "r" in color && "g" in color && "b" in color) {
    return { r: color.r, g: color.g, b: color.b, a: color.a ?? 1 };
  }
  throw new Error(`Invalid color: ${JSON.stringify(color)}`);
}

function solidPaint(color, opacity) {
  const { r, g, b, a } = parseColor(color);
  return { type: "SOLID", color: { r, g, b }, opacity: opacity ?? a };
}

function buildPaint(spec) {
  if (!spec || !spec.type) throw new Error("Each paint needs a type");
  if (spec.type === "SOLID") {
    const paint = solidPaint(spec.color, spec.opacity);
    if (spec.visible !== undefined) paint.visible = spec.visible;
    return paint;
  }
  if (spec.type === "IMAGE") {
    if (!spec.imageHash) throw new Error("IMAGE paints need an imageHash (use set_image_fill to upload an image)");
    return { type: "IMAGE", imageHash: spec.imageHash, scaleMode: spec.scaleMode || "FILL", opacity: spec.opacity ?? 1 };
  }
  if (spec.type.indexOf("GRADIENT_") === 0) {
    const stops = spec.stops || [];
    if (stops.length < 2) throw new Error("Gradients need at least two stops");
    return {
      type: spec.type,
      gradientTransform: gradientTransformForAngle(spec.angle ?? 0),
      gradientStops: stops.map((stop) => ({ position: stop.position, color: parseColor(stop.color) })),
      opacity: spec.opacity ?? 1,
    };
  }
  throw new Error(`Unsupported paint type: ${spec.type}`);
}

// Rotates the default left-to-right gradient around the node's centre; 90 runs top to bottom.
function gradientTransformForAngle(angleDegrees) {
  const radians = (angleDegrees * Math.PI) / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  return [
    [cos, sin, 0.5 - 0.5 * cos - 0.5 * sin],
    [-sin, cos, 0.5 + 0.5 * sin - 0.5 * cos],
  ];
}

function buildEffect(spec) {
  const visible = spec.visible ?? true;
  if (spec.type === "DROP_SHADOW" || spec.type === "INNER_SHADOW") {
    const effect = {
      type: spec.type,
      color: parseColor(spec.color ?? "#00000040"),
      offset: { x: spec.offset?.x ?? 0, y: spec.offset?.y ?? 4 },
      radius: spec.radius ?? 8,
      spread: spec.spread ?? 0,
      visible,
      blendMode: spec.blendMode || "NORMAL",
    };
    if (spec.type === "DROP_SHADOW" && spec.showShadowBehindNode !== undefined) {
      effect.showShadowBehindNode = spec.showShadowBehindNode;
    }
    return effect;
  }
  if (spec.type === "LAYER_BLUR" || spec.type === "BACKGROUND_BLUR") {
    return { type: spec.type, blurType: "NORMAL", radius: spec.radius ?? 8, visible };
  }
  throw new Error(`Unsupported effect type: ${spec.type}`);
}

function buildLayoutGrid(spec) {
  const color = parseColor(spec.color ?? "#FF000019");
  if (spec.pattern === "GRID") {
    return { pattern: "GRID", sectionSize: spec.sectionSize ?? 8, visible: spec.visible ?? true, color };
  }
  const alignment = spec.alignment || "STRETCH";
  const grid = {
    pattern: spec.pattern,
    alignment,
    gutterSize: spec.gutterSize ?? 20,
    count: spec.count ?? 12,
    visible: spec.visible ?? true,
    color,
  };
  if (alignment !== "CENTER") grid.offset = spec.offset ?? 0;
  if (alignment !== "STRETCH") grid.sectionSize = spec.sectionSize ?? 60;
  return grid;
}

function toLineHeight(value) {
  if (value === "AUTO") return { unit: "AUTO" };
  if (typeof value === "number") return { unit: "PIXELS", value };
  return { unit: value.unit, value: value.value };
}

function toLetterSpacing(value) {
  if (typeof value === "number") return { unit: "PIXELS", value };
  return { unit: value.unit, value: value.value };
}

async function loadFontsOfTextNode(node) {
  if (node.characters.length === 0) {
    if (node.fontName !== figma.mixed) await figma.loadFontAsync(node.fontName);
    return;
  }
  const fonts = node.getRangeAllFontNames(0, node.characters.length);
  await Promise.all(fonts.map((font) => figma.loadFontAsync(font)));
}

// Fills in whichever of family or style was left out from the node's current font.
async function resolveFontName(node, params, rangeStart) {
  if (!params.fontFamily && !params.fontStyle) return undefined;
  const current =
    rangeStart !== undefined && node.characters.length > 0
      ? node.getRangeFontName(rangeStart, rangeStart + 1)
      : node.fontName;
  const currentFont = current === figma.mixed ? { family: "Inter", style: "Regular" } : current;
  return { family: params.fontFamily || currentFont.family, style: params.fontStyle || currentFont.style };
}

function buildReaction(spec) {
  const trigger = { type: spec.trigger };
  if (spec.trigger === "AFTER_TIMEOUT") trigger.timeout = (spec.delayMs ?? 800) / 1000;
  if (["MOUSE_ENTER", "MOUSE_LEAVE", "MOUSE_UP", "MOUSE_DOWN"].indexOf(spec.trigger) !== -1) {
    trigger.delay = (spec.delayMs ?? 0) / 1000;
  }
  return { trigger, actions: [buildAction(spec)] };
}

function buildAction(spec) {
  const navigationByAction = {
    navigate: "NAVIGATE",
    swap: "SWAP",
    overlay: "OVERLAY",
    scroll_to: "SCROLL_TO",
    change_to: "CHANGE_TO",
  };
  if (spec.action === "back") return { type: "BACK" };
  if (spec.action === "close") return { type: "CLOSE" };
  if (spec.action === "url") {
    if (!spec.url) throw new Error("A url action needs a url");
    return { type: "URL", url: spec.url };
  }
  const navigation = navigationByAction[spec.action];
  if (!navigation) throw new Error(`Unsupported action: ${spec.action}`);
  if (!spec.destinationId) throw new Error(`A ${spec.action} action needs a destinationId`);
  return {
    type: "NODE",
    destinationId: spec.destinationId,
    navigation,
    transition: buildTransition(spec.transition),
    preserveScrollPosition: false,
  };
}

function buildTransition(spec) {
  if (!spec || spec.type === "INSTANT") return null;
  const transition = {
    type: spec.type,
    easing: { type: spec.easing || "EASE_OUT" },
    duration: (spec.durationMs ?? 300) / 1000,
  };
  if (["MOVE_IN", "MOVE_OUT", "PUSH", "SLIDE_IN", "SLIDE_OUT"].indexOf(spec.type) !== -1) {
    transition.direction = spec.direction || "LEFT";
    transition.matchLayers = spec.matchLayers ?? false;
  }
  return transition;
}

// postMessage only carries structured-cloneable data; Figma nodes and symbols are not.
function toSerializable(value) {
  if (value === undefined) return null;
  return JSON.parse(
    JSON.stringify(value, (key, item) => {
      if (typeof item === "symbol") return String(item);
      if (item && typeof item === "object" && "id" in item && "type" in item && "parent" in item) {
        return summarizeNode(item);
      }
      return item;
    })
  );
}

// COMMAND_CATALOG is prepended to the bundle by scripts/build-plugin.ts, generated
// from the server's tool definitions, so the server can register tools the plugin
// gained after the server started.
function describeCommands() {
  return { commands: typeof COMMAND_CATALOG === "undefined" ? [] : COMMAND_CATALOG };
}

// The channel is kept per user and per file: clientStorage is per user, and a
// random key in the file's plugin data tells files apart. Reruns, including hot
// reloads, then rejoin the channel the MCP server is already in.
const CHANNEL_FILE_KEY = "channelFileKey";

async function getSavedChannel() {
  try {
    const savedChannel = await figma.clientStorage.getAsync(getChannelStorageKey());
    return typeof savedChannel === "string" && savedChannel ? savedChannel : null;
  } catch (error) {
    console.error("Could not read the saved channel:", error);
    return null;
  }
}

async function saveChannel(channel) {
  if (typeof channel !== "string" || !channel) return;
  try {
    await figma.clientStorage.setAsync(getChannelStorageKey(), channel);
  } catch (error) {
    console.error("Could not save the channel:", error);
  }
}

function getChannelStorageKey() {
  return "channel:" + getChannelFileKey();
}

function getChannelFileKey() {
  try {
    let fileKey = figma.root.getPluginData(CHANNEL_FILE_KEY);
    if (!fileKey) {
      fileKey = Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
      figma.root.setPluginData(CHANNEL_FILE_KEY, fileKey);
    }
    return fileKey;
  } catch {
    // Plugin data cannot be written in some read-only contexts; share one channel there.
    return "default";
  }
}
