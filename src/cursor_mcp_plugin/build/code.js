var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
const COMMAND_CATALOG = [{ "name": "create_ellipse", "description": "Create an ellipse, optionally as an arc or ring via arcData (angles in radians)", "inputSchema": { "type": "object", "properties": { "x": { "type": "number", "description": "X position relative to the parent" }, "y": { "type": "number", "description": "Y position relative to the parent" }, "width": { "type": "number", "exclusiveMinimum": 0 }, "height": { "type": "number", "exclusiveMinimum": 0 }, "name": { "type": "string" }, "parentId": { "type": "string", "description": "Parent node ID; defaults to the current page" }, "fillColor": { "anyOf": [{ "type": "string" }, { "type": "object", "properties": { "r": { "type": "number", "minimum": 0, "maximum": 1 }, "g": { "type": "number", "minimum": 0, "maximum": 1 }, "b": { "type": "number", "minimum": 0, "maximum": 1 }, "a": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["r", "g", "b"], "additionalProperties": false }], "description": 'Hex like "#1E90FF" or "#1E90FF80", or { r, g, b, a } with channels from 0 to 1' }, "arcData": { "type": "object", "properties": { "startingAngle": { "type": "number" }, "endingAngle": { "type": "number" }, "innerRadius": { "type": "number", "minimum": 0, "maximum": 1 } }, "additionalProperties": false } }, "additionalProperties": false } }, { "name": "create_polygon", "description": "Create a regular polygon", "inputSchema": { "type": "object", "properties": { "x": { "type": "number", "description": "X position relative to the parent" }, "y": { "type": "number", "description": "Y position relative to the parent" }, "width": { "type": "number", "exclusiveMinimum": 0 }, "height": { "type": "number", "exclusiveMinimum": 0 }, "name": { "type": "string" }, "parentId": { "type": "string", "description": "Parent node ID; defaults to the current page" }, "fillColor": { "anyOf": [{ "type": "string" }, { "type": "object", "properties": { "r": { "type": "number", "minimum": 0, "maximum": 1 }, "g": { "type": "number", "minimum": 0, "maximum": 1 }, "b": { "type": "number", "minimum": 0, "maximum": 1 }, "a": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["r", "g", "b"], "additionalProperties": false }], "description": 'Hex like "#1E90FF" or "#1E90FF80", or { r, g, b, a } with channels from 0 to 1' }, "pointCount": { "type": "integer", "minimum": 3 } }, "additionalProperties": false } }, { "name": "create_star", "description": "Create a star", "inputSchema": { "type": "object", "properties": { "x": { "type": "number", "description": "X position relative to the parent" }, "y": { "type": "number", "description": "Y position relative to the parent" }, "width": { "type": "number", "exclusiveMinimum": 0 }, "height": { "type": "number", "exclusiveMinimum": 0 }, "name": { "type": "string" }, "parentId": { "type": "string", "description": "Parent node ID; defaults to the current page" }, "fillColor": { "anyOf": [{ "type": "string" }, { "type": "object", "properties": { "r": { "type": "number", "minimum": 0, "maximum": 1 }, "g": { "type": "number", "minimum": 0, "maximum": 1 }, "b": { "type": "number", "minimum": 0, "maximum": 1 }, "a": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["r", "g", "b"], "additionalProperties": false }], "description": 'Hex like "#1E90FF" or "#1E90FF80", or { r, g, b, a } with channels from 0 to 1' }, "pointCount": { "type": "integer", "minimum": 3 }, "innerRadius": { "type": "number", "minimum": 0, "maximum": 1, "description": "Inner radius as a ratio of the outer radius" } }, "additionalProperties": false } }, { "name": "create_line", "description": "Create a straight line", "inputSchema": { "type": "object", "properties": { "x": { "type": "number" }, "y": { "type": "number" }, "length": { "type": "number", "exclusiveMinimum": 0 }, "rotation": { "type": "number", "description": "Degrees, counter-clockwise" }, "strokeColor": { "anyOf": [{ "type": "string" }, { "type": "object", "properties": { "r": { "type": "number", "minimum": 0, "maximum": 1 }, "g": { "type": "number", "minimum": 0, "maximum": 1 }, "b": { "type": "number", "minimum": 0, "maximum": 1 }, "a": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["r", "g", "b"], "additionalProperties": false }], "description": 'Hex like "#1E90FF" or "#1E90FF80", or { r, g, b, a } with channels from 0 to 1' }, "strokeWeight": { "type": "number", "exclusiveMinimum": 0 }, "name": { "type": "string" }, "parentId": { "type": "string", "description": "Parent node ID; defaults to the current page" } }, "additionalProperties": false } }, { "name": "create_node_from_svg", "description": "Create vector layers from an SVG string (icons, logos, custom paths). Returns the wrapping frame", "inputSchema": { "type": "object", "properties": { "svg": { "type": "string", "description": "Complete SVG markup" }, "x": { "type": "number" }, "y": { "type": "number" }, "name": { "type": "string" }, "parentId": { "type": "string", "description": "Parent node ID; defaults to the current page" } }, "required": ["svg"], "additionalProperties": false } }, { "name": "boolean_operation", "description": "Combine shapes with a boolean operation. SUBTRACT removes the later nodes from the first", "inputSchema": { "type": "object", "properties": { "nodeIds": { "type": "array", "items": { "type": "string" }, "minItems": 2 }, "operation": { "type": "string", "enum": ["UNION", "SUBTRACT", "INTERSECT", "EXCLUDE"] }, "name": { "type": "string" } }, "required": ["nodeIds", "operation"], "additionalProperties": false } }, { "name": "flatten_nodes", "description": "Flatten nodes into a single vector", "inputSchema": { "type": "object", "properties": { "nodeIds": { "type": "array", "items": { "type": "string" }, "minItems": 1, "description": "Figma node IDs" }, "name": { "type": "string" } }, "required": ["nodeIds"], "additionalProperties": false } }, { "name": "group_nodes", "description": "Group nodes that share a parent", "inputSchema": { "type": "object", "properties": { "nodeIds": { "type": "array", "items": { "type": "string" }, "minItems": 1, "description": "Figma node IDs" }, "name": { "type": "string" } }, "required": ["nodeIds"], "additionalProperties": false } }, { "name": "ungroup_node", "description": "Ungroup a group, keeping its children in place", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' } }, "required": ["nodeId"], "additionalProperties": false } }, { "name": "reorder_node", "description": "Change a node's stacking order within its parent", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "position": { "type": "string", "enum": ["front", "back", "forward", "backward"] }, "index": { "type": "integer", "minimum": 0, "description": "Exact index among siblings; 0 is the back" } }, "required": ["nodeId"], "additionalProperties": false } }, { "name": "set_node_properties", "description": "Set general node properties: visible, locked, opacity, blendMode, rotation, isMask, clipsContent, cornerSmoothing, per-corner radii, auto-layout extras (layoutWrap, counterAxisSpacing, counterAxisAlignContent, layoutPositioning, strokesIncludedInLayout, itemReverseZIndex, layoutGrow, layoutAlign), min/max sizes, x and y. Reports what applied and what failed", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "properties": { "type": "object", "properties": { "visible": { "type": "boolean" }, "locked": { "type": "boolean" }, "opacity": { "type": "number", "minimum": 0, "maximum": 1 }, "blendMode": { "type": "string" }, "rotation": { "type": "number" }, "isMask": { "type": "boolean" }, "clipsContent": { "type": "boolean" }, "cornerSmoothing": { "type": "number", "minimum": 0, "maximum": 1 }, "topLeftRadius": { "type": "number", "minimum": 0 }, "topRightRadius": { "type": "number", "minimum": 0 }, "bottomLeftRadius": { "type": "number", "minimum": 0 }, "bottomRightRadius": { "type": "number", "minimum": 0 }, "layoutWrap": { "type": "string", "enum": ["NO_WRAP", "WRAP"] }, "counterAxisSpacing": { "type": "number" }, "counterAxisAlignContent": { "type": "string", "enum": ["AUTO", "SPACE_BETWEEN"] }, "layoutPositioning": { "type": "string", "enum": ["AUTO", "ABSOLUTE"] }, "strokesIncludedInLayout": { "type": "boolean" }, "itemReverseZIndex": { "type": "boolean" }, "layoutGrow": { "type": "number", "minimum": 0, "maximum": 1 }, "layoutAlign": { "type": "string", "enum": ["MIN", "CENTER", "MAX", "STRETCH", "INHERIT"] }, "minWidth": { "type": ["number", "null"] }, "maxWidth": { "type": ["number", "null"] }, "minHeight": { "type": ["number", "null"] }, "maxHeight": { "type": ["number", "null"] }, "x": { "type": "number" }, "y": { "type": "number" } }, "additionalProperties": false } }, "required": ["nodeId", "properties"], "additionalProperties": false } }, { "name": "set_constraints", "description": "Set how a node resizes with its parent frame", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "horizontal": { "type": "string", "enum": ["MIN", "CENTER", "MAX", "STRETCH", "SCALE"] }, "vertical": { "type": "string", "enum": ["MIN", "CENTER", "MAX", "STRETCH", "SCALE"] } }, "required": ["nodeId"], "additionalProperties": false } }, { "name": "get_pages", "description": "List the pages of the document and which one is current", "inputSchema": { "type": "object", "properties": {}, "additionalProperties": false } }, { "name": "create_page", "description": "Create a page (the Starter plan limits pages per file)", "inputSchema": { "type": "object", "properties": { "name": { "type": "string" }, "switchTo": { "type": "boolean" } }, "additionalProperties": false } }, { "name": "set_current_page", "description": "Switch the current page; most other tools act on the current page", "inputSchema": { "type": "object", "properties": { "pageId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' } }, "required": ["pageId"], "additionalProperties": false } }, { "name": "set_fills", "description": "Replace a node's fills or strokes with solid colors, gradients (linear, radial, angular, diamond) or existing images. An empty list removes them", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "paints": { "type": "array", "items": { "anyOf": [{ "type": "object", "properties": { "type": { "type": "string", "const": "SOLID" }, "color": { "anyOf": [{ "type": "string" }, { "type": "object", "properties": { "r": { "type": "number", "minimum": 0, "maximum": 1 }, "g": { "type": "number", "minimum": 0, "maximum": 1 }, "b": { "type": "number", "minimum": 0, "maximum": 1 }, "a": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["r", "g", "b"], "additionalProperties": false }], "description": 'Hex like "#1E90FF" or "#1E90FF80", or { r, g, b, a } with channels from 0 to 1' }, "opacity": { "type": "number", "minimum": 0, "maximum": 1 }, "visible": { "type": "boolean" } }, "required": ["type", "color"], "additionalProperties": false }, { "type": "object", "properties": { "type": { "type": "string", "enum": ["GRADIENT_LINEAR", "GRADIENT_RADIAL", "GRADIENT_ANGULAR", "GRADIENT_DIAMOND"] }, "stops": { "type": "array", "items": { "type": "object", "properties": { "position": { "type": "number", "minimum": 0, "maximum": 1 }, "color": { "anyOf": [{ "type": "string" }, { "type": "object", "properties": { "r": { "type": "number", "minimum": 0, "maximum": 1 }, "g": { "type": "number", "minimum": 0, "maximum": 1 }, "b": { "type": "number", "minimum": 0, "maximum": 1 }, "a": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["r", "g", "b"], "additionalProperties": false }], "description": 'Hex like "#1E90FF" or "#1E90FF80", or { r, g, b, a } with channels from 0 to 1' } }, "required": ["position", "color"], "additionalProperties": false }, "minItems": 2 }, "angle": { "type": "number", "description": "Degrees; 0 runs left to right, 90 top to bottom" }, "opacity": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["type", "stops"], "additionalProperties": false }, { "type": "object", "properties": { "type": { "type": "string", "const": "IMAGE" }, "imageHash": { "type": "string", "description": "Hash of an image already in the file, e.g. from set_image_fill" }, "scaleMode": { "type": "string", "enum": ["FILL", "FIT", "CROP", "TILE"] }, "opacity": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["type", "imageHash"], "additionalProperties": false }] } }, "target": { "type": "string", "enum": ["fills", "strokes"] } }, "required": ["nodeId", "paints"], "additionalProperties": false } }, { "name": "set_effects", "description": "Replace a node's effects: drop and inner shadows, layer and background blur. An empty list removes them", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "effects": { "type": "array", "items": { "type": "object", "properties": { "type": { "type": "string", "enum": ["DROP_SHADOW", "INNER_SHADOW", "LAYER_BLUR", "BACKGROUND_BLUR"] }, "color": { "anyOf": [{ "type": "string" }, { "type": "object", "properties": { "r": { "type": "number", "minimum": 0, "maximum": 1 }, "g": { "type": "number", "minimum": 0, "maximum": 1 }, "b": { "type": "number", "minimum": 0, "maximum": 1 }, "a": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["r", "g", "b"], "additionalProperties": false }], "description": 'Shadows only; default "#00000040"' }, "offset": { "type": "object", "properties": { "x": { "type": "number" }, "y": { "type": "number" } }, "required": ["x", "y"], "additionalProperties": false, "description": "Shadows only; default { x: 0, y: 4 }" }, "radius": { "type": "number", "minimum": 0, "description": "Blur radius; default 8" }, "spread": { "type": "number", "description": "Shadows only" }, "visible": { "type": "boolean" }, "blendMode": { "type": "string" }, "showShadowBehindNode": { "type": "boolean" } }, "required": ["type"], "additionalProperties": false } } }, "required": ["nodeId", "effects"], "additionalProperties": false } }, { "name": "set_stroke_properties", "description": "Set stroke weight, alignment, dashes, caps, joins, per-side weights and color", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "strokeColor": { "anyOf": [{ "type": "string" }, { "type": "object", "properties": { "r": { "type": "number", "minimum": 0, "maximum": 1 }, "g": { "type": "number", "minimum": 0, "maximum": 1 }, "b": { "type": "number", "minimum": 0, "maximum": 1 }, "a": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["r", "g", "b"], "additionalProperties": false }], "description": 'Hex like "#1E90FF" or "#1E90FF80", or { r, g, b, a } with channels from 0 to 1' }, "strokeWeight": { "type": "number", "minimum": 0 }, "strokeAlign": { "type": "string", "enum": ["INSIDE", "OUTSIDE", "CENTER"] }, "dashPattern": { "type": "array", "items": { "type": "number", "minimum": 0 }, "description": "e.g. [4, 2]; [] for a solid line" }, "strokeCap": { "type": "string", "enum": ["NONE", "ROUND", "SQUARE", "ARROW_LINES", "ARROW_EQUILATERAL", "DIAMOND_FILLED", "TRIANGLE_FILLED", "CIRCLE_FILLED"] }, "strokeJoin": { "type": "string", "enum": ["MITER", "BEVEL", "ROUND"] }, "strokeMiterLimit": { "type": "number" }, "strokeTopWeight": { "type": "number", "minimum": 0 }, "strokeRightWeight": { "type": "number", "minimum": 0 }, "strokeBottomWeight": { "type": "number", "minimum": 0 }, "strokeLeftWeight": { "type": "number", "minimum": 0 } }, "required": ["nodeId"], "additionalProperties": false } }, { "name": "set_text_properties", "description": "Style a text node: font, size, line height, letter spacing, case, decoration and color, for the whole node or a character range (start/end), plus alignment, auto-resize, paragraph spacing and truncation for the whole node", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "fontFamily": { "type": "string" }, "fontStyle": { "type": "string", "description": 'e.g. "Regular", "Bold", "Semi Bold"' }, "fontSize": { "type": "number", "exclusiveMinimum": 0 }, "lineHeight": { "anyOf": [{ "type": "string", "const": "AUTO" }, { "type": "number" }, { "type": "object", "properties": { "unit": { "type": "string", "enum": ["PIXELS", "PERCENT"] }, "value": { "type": "number" } }, "required": ["unit", "value"], "additionalProperties": false }], "description": '"AUTO", pixels as a number, or { unit, value }' }, "letterSpacing": { "anyOf": [{ "type": "number" }, { "type": "object", "properties": { "unit": { "type": "string", "enum": ["PIXELS", "PERCENT"] }, "value": { "type": "number" } }, "required": ["unit", "value"], "additionalProperties": false }], "description": "Pixels as a number, or { unit, value }" }, "textCase": { "type": "string", "enum": ["ORIGINAL", "UPPER", "LOWER", "TITLE", "SMALL_CAPS", "SMALL_CAPS_FORCED"] }, "textDecoration": { "type": "string", "enum": ["NONE", "UNDERLINE", "STRIKETHROUGH"] }, "color": { "anyOf": [{ "type": "string" }, { "type": "object", "properties": { "r": { "type": "number", "minimum": 0, "maximum": 1 }, "g": { "type": "number", "minimum": 0, "maximum": 1 }, "b": { "type": "number", "minimum": 0, "maximum": 1 }, "a": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["r", "g", "b"], "additionalProperties": false }], "description": 'Hex like "#1E90FF" or "#1E90FF80", or { r, g, b, a } with channels from 0 to 1' }, "start": { "type": "integer", "minimum": 0, "description": "Range start (inclusive)" }, "end": { "type": "integer", "minimum": 0, "description": "Range end (exclusive)" }, "textAlignHorizontal": { "type": "string", "enum": ["LEFT", "CENTER", "RIGHT", "JUSTIFIED"] }, "textAlignVertical": { "type": "string", "enum": ["TOP", "CENTER", "BOTTOM"] }, "textAutoResize": { "type": "string", "enum": ["NONE", "WIDTH_AND_HEIGHT", "HEIGHT", "TRUNCATE"] }, "paragraphSpacing": { "type": "number", "minimum": 0 }, "paragraphIndent": { "type": "number", "minimum": 0 }, "textTruncation": { "type": "string", "enum": ["DISABLED", "ENDING"] }, "maxLines": { "anyOf": [{ "type": "integer", "exclusiveMinimum": 0 }, { "type": "null" }] } }, "required": ["nodeId"], "additionalProperties": false } }, { "name": "get_available_fonts", "description": "List font families and styles available in Figma, filtered by a name fragment", "inputSchema": { "type": "object", "properties": { "query": { "type": "string" }, "limit": { "type": "integer", "exclusiveMinimum": 0 } }, "additionalProperties": false } }, { "name": "set_layout_grids", "description": "Replace a frame's layout grids (columns, rows or a square grid). An empty list removes them", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "grids": { "type": "array", "items": { "type": "object", "properties": { "pattern": { "type": "string", "enum": ["COLUMNS", "ROWS", "GRID"] }, "count": { "type": "integer", "exclusiveMinimum": 0 }, "gutterSize": { "type": "number", "minimum": 0 }, "offset": { "type": "number", "minimum": 0 }, "sectionSize": { "type": "number", "exclusiveMinimum": 0 }, "alignment": { "type": "string", "enum": ["MIN", "MAX", "STRETCH", "CENTER"] }, "color": { "anyOf": [{ "type": "string" }, { "type": "object", "properties": { "r": { "type": "number", "minimum": 0, "maximum": 1 }, "g": { "type": "number", "minimum": 0, "maximum": 1 }, "b": { "type": "number", "minimum": 0, "maximum": 1 }, "a": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["r", "g", "b"], "additionalProperties": false }], "description": 'Hex like "#1E90FF" or "#1E90FF80", or { r, g, b, a } with channels from 0 to 1' }, "visible": { "type": "boolean" } }, "required": ["pattern"], "additionalProperties": false } } }, "required": ["nodeId", "grids"], "additionalProperties": false } }, { "name": "create_component", "description": "Turn an existing node into a component (nodeId), or create an empty component", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": "Node to convert; omit to create an empty component" }, "description": { "type": "string" }, "x": { "type": "number", "description": "X position relative to the parent" }, "y": { "type": "number", "description": "Y position relative to the parent" }, "width": { "type": "number", "exclusiveMinimum": 0 }, "height": { "type": "number", "exclusiveMinimum": 0 }, "name": { "type": "string" }, "parentId": { "type": "string", "description": "Parent node ID; defaults to the current page" }, "fillColor": { "anyOf": [{ "type": "string" }, { "type": "object", "properties": { "r": { "type": "number", "minimum": 0, "maximum": 1 }, "g": { "type": "number", "minimum": 0, "maximum": 1 }, "b": { "type": "number", "minimum": 0, "maximum": 1 }, "a": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["r", "g", "b"], "additionalProperties": false }], "description": 'Hex like "#1E90FF" or "#1E90FF80", or { r, g, b, a } with channels from 0 to 1' } }, "additionalProperties": false } }, { "name": "combine_as_variants", "description": 'Combine components into a component set. Name each component like "Size=Large, State=Hover" first to define variant properties', "inputSchema": { "type": "object", "properties": { "componentIds": { "type": "array", "items": { "type": "string" }, "minItems": 1 }, "name": { "type": "string" }, "parentId": { "type": "string", "description": "Parent node ID; defaults to the current page" } }, "required": ["componentIds"], "additionalProperties": false } }, { "name": "add_component_property", "description": "Add a BOOLEAN, TEXT, INSTANCE_SWAP or VARIANT property to a component or component set. Returns the property key used by set_component_property_references and set_instance_properties", "inputSchema": { "type": "object", "properties": { "componentId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "name": { "type": "string" }, "type": { "type": "string", "enum": ["BOOLEAN", "TEXT", "INSTANCE_SWAP", "VARIANT"] }, "defaultValue": { "type": ["string", "boolean"], "description": "For INSTANCE_SWAP, a component ID" }, "preferredValues": { "type": "array", "items": { "type": "object", "properties": { "type": { "type": "string", "enum": ["COMPONENT", "COMPONENT_SET"] }, "key": { "type": "string" } }, "required": ["type", "key"], "additionalProperties": false } } }, "required": ["componentId", "name", "type", "defaultValue"], "additionalProperties": false } }, { "name": "edit_component_property", "description": "Rename a component property or change its default value", "inputSchema": { "type": "object", "properties": { "componentId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "propertyName": { "type": "string", "description": 'Property name ("Label") or full key ("Label#12:0")' }, "newName": { "type": "string" }, "defaultValue": { "type": ["string", "boolean"] } }, "required": ["componentId", "propertyName"], "additionalProperties": false } }, { "name": "delete_component_property", "description": "Delete a component property", "inputSchema": { "type": "object", "properties": { "componentId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "propertyName": { "type": "string" } }, "required": ["componentId", "propertyName"], "additionalProperties": false } }, { "name": "set_component_property_references", "description": "Link a layer inside a component to component properties: its text (characters), visibility (visible) or swapped instance (mainComponent)", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "references": { "type": "object", "properties": { "characters": { "type": "string" }, "visible": { "type": "string" }, "mainComponent": { "type": "string" } }, "additionalProperties": false, "description": "Values are property names or keys from add_component_property" } }, "required": ["nodeId", "references"], "additionalProperties": false } }, { "name": "set_instance_properties", "description": 'Set variants and component properties on an instance, nested instances included. Keys are property names ("Label") or full keys ("Label#1:4"); INSTANCE_SWAP values are component IDs', "inputSchema": { "type": "object", "properties": { "instanceId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "properties": { "type": "object", "additionalProperties": { "type": ["string", "boolean"] } } }, "required": ["instanceId", "properties"], "additionalProperties": false } }, { "name": "get_component_info", "description": "Describe a component, component set or instance: its properties (key, name, type, default, variant options), variants, which layers each property drives, and for instances the current values and nested instances", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' } }, "required": ["nodeId"], "additionalProperties": false } }, { "name": "swap_instance_component", "description": "Swap an instance to a different main component, keeping overrides where possible", "inputSchema": { "type": "object", "properties": { "instanceId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "componentId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' } }, "required": ["instanceId", "componentId"], "additionalProperties": false } }, { "name": "detach_instance", "description": "Detach an instance into a plain frame", "inputSchema": { "type": "object", "properties": { "instanceId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' } }, "required": ["instanceId"], "additionalProperties": false } }, { "name": "get_local_variables", "description": "List local variable collections, their modes and variables with values per mode", "inputSchema": { "type": "object", "properties": { "collectionId": { "type": "string" } }, "additionalProperties": false } }, { "name": "create_variable_collection", "description": "Create a variable collection. The first mode name renames the default mode; the Starter plan may allow only one mode", "inputSchema": { "type": "object", "properties": { "name": { "type": "string" }, "modes": { "type": "array", "items": { "type": "string" } } }, "required": ["name"], "additionalProperties": false } }, { "name": "add_variable_mode", "description": "Add a mode to a variable collection (limited on the Starter plan)", "inputSchema": { "type": "object", "properties": { "collectionId": { "type": "string" }, "name": { "type": "string" } }, "required": ["collectionId", "name"], "additionalProperties": false } }, { "name": "create_variable", "description": "Create a variable, optionally with values keyed by mode ID or mode name", "inputSchema": { "type": "object", "properties": { "collectionId": { "type": "string" }, "name": { "type": "string", "description": 'Use slashes for groups, e.g. "color/primary"' }, "type": { "type": "string", "enum": ["COLOR", "FLOAT", "STRING", "BOOLEAN"] }, "values": { "type": "object", "additionalProperties": { "anyOf": [{ "type": "number" }, { "type": "boolean" }, { "type": "string" }, { "anyOf": [{ "type": "string" }, { "type": "object", "properties": { "r": { "type": "number", "minimum": 0, "maximum": 1 }, "g": { "type": "number", "minimum": 0, "maximum": 1 }, "b": { "type": "number", "minimum": 0, "maximum": 1 }, "a": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["r", "g", "b"], "additionalProperties": false }], "description": 'Hex like "#1E90FF" or "#1E90FF80", or { r, g, b, a } with channels from 0 to 1' }, { "type": "object", "properties": { "aliasVariableId": { "type": "string" } }, "required": ["aliasVariableId"], "additionalProperties": false }], "description": "Number, boolean, string, a color for COLOR variables, or { aliasVariableId } to point at another variable" } }, "description": { "type": "string" }, "scopes": { "type": "array", "items": { "type": "string" }, "description": 'e.g. ["ALL_FILLS"], ["GAP", "WIDTH_HEIGHT"], ["CORNER_RADIUS"]' } }, "required": ["collectionId", "name", "type"], "additionalProperties": false } }, { "name": "set_variable_value", "description": "Set a variable's value for one mode (default mode if omitted)", "inputSchema": { "type": "object", "properties": { "variableId": { "type": "string" }, "mode": { "type": "string", "description": "Mode ID or mode name" }, "value": { "anyOf": [{ "type": "number" }, { "type": "boolean" }, { "type": "string" }, { "anyOf": [{ "type": "string" }, { "type": "object", "properties": { "r": { "type": "number", "minimum": 0, "maximum": 1 }, "g": { "type": "number", "minimum": 0, "maximum": 1 }, "b": { "type": "number", "minimum": 0, "maximum": 1 }, "a": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["r", "g", "b"], "additionalProperties": false }], "description": 'Hex like "#1E90FF" or "#1E90FF80", or { r, g, b, a } with channels from 0 to 1' }, { "type": "object", "properties": { "aliasVariableId": { "type": "string" } }, "required": ["aliasVariableId"], "additionalProperties": false }], "description": "Number, boolean, string, a color for COLOR variables, or { aliasVariableId } to point at another variable" } }, "required": ["variableId", "value"], "additionalProperties": false } }, { "name": "delete_variable", "description": "Delete a variable", "inputSchema": { "type": "object", "properties": { "variableId": { "type": "string" } }, "required": ["variableId"], "additionalProperties": false } }, { "name": "bind_variable", "description": "Bind a variable to a node field such as width, height, itemSpacing, padding*, cornerRadius, topLeftRadius, opacity, visible, strokeWeight, characters, fontSize, fontFamily, fontStyle, lineHeight, letterSpacing. Omit variableId to unbind", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "field": { "type": "string" }, "variableId": { "type": "string" } }, "required": ["nodeId", "field"], "additionalProperties": false } }, { "name": "bind_paint_variable", "description": "Bind a COLOR variable to a solid fill or stroke", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "variableId": { "type": "string" }, "target": { "type": "string", "enum": ["fills", "strokes"] }, "paintIndex": { "type": "integer", "minimum": 0 } }, "required": ["nodeId", "variableId"], "additionalProperties": false } }, { "name": "set_variable_mode_for_node", "description": "Choose which mode of a collection a frame and its children use, e.g. Dark", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "collectionId": { "type": "string" }, "mode": { "type": "string", "description": "Mode ID or mode name" } }, "required": ["nodeId", "collectionId", "mode"], "additionalProperties": false } }, { "name": "create_paint_style", "description": "Create a color or gradient style", "inputSchema": { "type": "object", "properties": { "name": { "type": "string" }, "paints": { "type": "array", "items": { "anyOf": [{ "type": "object", "properties": { "type": { "type": "string", "const": "SOLID" }, "color": { "anyOf": [{ "type": "string" }, { "type": "object", "properties": { "r": { "type": "number", "minimum": 0, "maximum": 1 }, "g": { "type": "number", "minimum": 0, "maximum": 1 }, "b": { "type": "number", "minimum": 0, "maximum": 1 }, "a": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["r", "g", "b"], "additionalProperties": false }], "description": 'Hex like "#1E90FF" or "#1E90FF80", or { r, g, b, a } with channels from 0 to 1' }, "opacity": { "type": "number", "minimum": 0, "maximum": 1 }, "visible": { "type": "boolean" } }, "required": ["type", "color"], "additionalProperties": false }, { "type": "object", "properties": { "type": { "type": "string", "enum": ["GRADIENT_LINEAR", "GRADIENT_RADIAL", "GRADIENT_ANGULAR", "GRADIENT_DIAMOND"] }, "stops": { "type": "array", "items": { "type": "object", "properties": { "position": { "type": "number", "minimum": 0, "maximum": 1 }, "color": { "anyOf": [{ "type": "string" }, { "type": "object", "properties": { "r": { "type": "number", "minimum": 0, "maximum": 1 }, "g": { "type": "number", "minimum": 0, "maximum": 1 }, "b": { "type": "number", "minimum": 0, "maximum": 1 }, "a": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["r", "g", "b"], "additionalProperties": false }], "description": 'Hex like "#1E90FF" or "#1E90FF80", or { r, g, b, a } with channels from 0 to 1' } }, "required": ["position", "color"], "additionalProperties": false }, "minItems": 2 }, "angle": { "type": "number", "description": "Degrees; 0 runs left to right, 90 top to bottom" }, "opacity": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["type", "stops"], "additionalProperties": false }, { "type": "object", "properties": { "type": { "type": "string", "const": "IMAGE" }, "imageHash": { "type": "string", "description": "Hash of an image already in the file, e.g. from set_image_fill" }, "scaleMode": { "type": "string", "enum": ["FILL", "FIT", "CROP", "TILE"] }, "opacity": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["type", "imageHash"], "additionalProperties": false }] }, "minItems": 1 }, "description": { "type": "string" } }, "required": ["name", "paints"], "additionalProperties": false } }, { "name": "create_text_style", "description": "Create a text style (defaults to Inter Regular)", "inputSchema": { "type": "object", "properties": { "name": { "type": "string" }, "fontFamily": { "type": "string" }, "fontStyle": { "type": "string", "description": 'e.g. "Regular", "Bold", "Semi Bold"' }, "fontSize": { "type": "number", "exclusiveMinimum": 0 }, "lineHeight": { "anyOf": [{ "type": "string", "const": "AUTO" }, { "type": "number" }, { "type": "object", "properties": { "unit": { "type": "string", "enum": ["PIXELS", "PERCENT"] }, "value": { "type": "number" } }, "required": ["unit", "value"], "additionalProperties": false }], "description": '"AUTO", pixels as a number, or { unit, value }' }, "letterSpacing": { "anyOf": [{ "type": "number" }, { "type": "object", "properties": { "unit": { "type": "string", "enum": ["PIXELS", "PERCENT"] }, "value": { "type": "number" } }, "required": ["unit", "value"], "additionalProperties": false }], "description": "Pixels as a number, or { unit, value }" }, "textCase": { "type": "string", "enum": ["ORIGINAL", "UPPER", "LOWER", "TITLE", "SMALL_CAPS", "SMALL_CAPS_FORCED"] }, "textDecoration": { "type": "string", "enum": ["NONE", "UNDERLINE", "STRIKETHROUGH"] }, "paragraphSpacing": { "type": "number", "minimum": 0 }, "description": { "type": "string" } }, "required": ["name"], "additionalProperties": false } }, { "name": "create_effect_style", "description": "Create a shadow or blur style", "inputSchema": { "type": "object", "properties": { "name": { "type": "string" }, "effects": { "type": "array", "items": { "type": "object", "properties": { "type": { "type": "string", "enum": ["DROP_SHADOW", "INNER_SHADOW", "LAYER_BLUR", "BACKGROUND_BLUR"] }, "color": { "anyOf": [{ "type": "string" }, { "type": "object", "properties": { "r": { "type": "number", "minimum": 0, "maximum": 1 }, "g": { "type": "number", "minimum": 0, "maximum": 1 }, "b": { "type": "number", "minimum": 0, "maximum": 1 }, "a": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["r", "g", "b"], "additionalProperties": false }], "description": 'Shadows only; default "#00000040"' }, "offset": { "type": "object", "properties": { "x": { "type": "number" }, "y": { "type": "number" } }, "required": ["x", "y"], "additionalProperties": false, "description": "Shadows only; default { x: 0, y: 4 }" }, "radius": { "type": "number", "minimum": 0, "description": "Blur radius; default 8" }, "spread": { "type": "number", "description": "Shadows only" }, "visible": { "type": "boolean" }, "blendMode": { "type": "string" }, "showShadowBehindNode": { "type": "boolean" } }, "required": ["type"], "additionalProperties": false }, "minItems": 1 }, "description": { "type": "string" } }, "required": ["name", "effects"], "additionalProperties": false } }, { "name": "apply_style", "description": "Apply a local style to a node as its fill, stroke, text, effect or grid style", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "styleId": { "type": "string" }, "target": { "type": "string", "enum": ["fill", "stroke", "text", "effect", "grid"] } }, "required": ["nodeId", "styleId", "target"], "additionalProperties": false } }, { "name": "delete_style", "description": "Delete a local style", "inputSchema": { "type": "object", "properties": { "styleId": { "type": "string" } }, "required": ["styleId"], "additionalProperties": false } }, { "name": "set_reactions", "description": "Set prototype interactions on a node, e.g. on click navigate to a frame with a smart-animate transition", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "reactions": { "type": "array", "items": { "type": "object", "properties": { "trigger": { "type": "string", "enum": ["ON_CLICK", "ON_HOVER", "ON_PRESS", "ON_DRAG", "AFTER_TIMEOUT", "MOUSE_ENTER", "MOUSE_LEAVE", "MOUSE_UP", "MOUSE_DOWN"] }, "delayMs": { "type": "number", "minimum": 0, "description": "Timeout for AFTER_TIMEOUT, delay for MOUSE_* triggers" }, "action": { "type": "string", "enum": ["navigate", "swap", "overlay", "scroll_to", "change_to", "back", "close", "url"] }, "destinationId": { "type": "string", "description": "Target frame or variant for navigate/swap/overlay/scroll_to/change_to" }, "url": { "type": "string" }, "transition": { "type": "object", "properties": { "type": { "type": "string", "enum": ["INSTANT", "DISSOLVE", "SMART_ANIMATE", "SCROLL_ANIMATE", "MOVE_IN", "MOVE_OUT", "PUSH", "SLIDE_IN", "SLIDE_OUT"] }, "durationMs": { "type": "number", "minimum": 0 }, "easing": { "type": "string", "enum": ["LINEAR", "EASE_IN", "EASE_OUT", "EASE_IN_AND_OUT", "GENTLE", "QUICK", "BOUNCY", "SLOW"] }, "direction": { "type": "string", "enum": ["LEFT", "RIGHT", "TOP", "BOTTOM"] }, "matchLayers": { "type": "boolean" } }, "required": ["type"], "additionalProperties": false } }, "required": ["trigger", "action"], "additionalProperties": false } }, "append": { "type": "boolean", "description": "Keep existing interactions; default replaces them" } }, "required": ["nodeId", "reactions"], "additionalProperties": false } }, { "name": "create_flow_starting_point", "description": "Mark a top-level frame as a prototype flow starting point", "inputSchema": { "type": "object", "properties": { "nodeId": { "type": "string", "description": 'Figma node ID, e.g. "12:34"' }, "name": { "type": "string" } }, "required": ["nodeId"], "additionalProperties": false } }, { "name": "get_node_owners", "description": "Say which session made each node: the owner stamped on the node or its nearest stamped ancestor. Prompts from the Figma plugin panel about a node go to its owner.", "inputSchema": { "type": "object", "properties": { "nodeIds": { "type": "array", "items": { "type": "string" }, "minItems": 1, "description": "Figma node IDs" } }, "required": ["nodeIds"], "additionalProperties": false } }, { "name": "claim_nodes", "description": "Make this session the owner of nodes (and, by inheritance, of their unstamped descendants), so prompts about them from the Figma plugin panel come here. Replaces any earlier owner.", "inputSchema": { "type": "object", "properties": { "nodeIds": { "type": "array", "items": { "type": "string" }, "minItems": 1, "description": "Figma node IDs" } }, "required": ["nodeIds"], "additionalProperties": false } }, { "name": "execute_plugin_code", "description": 'Run JavaScript inside the Figma plugin as the body of an async function and return { result, plugin }. Use only when no dedicated tool fits; it can change or delete anything in the open file. In scope: `figma`, `args` (the args parameter plus any argsFiles) and `state`, an object kept between calls. The plugin runs with documentAccess "dynamic-page": sync getters such as instance.mainComponent, figma.getNodeById and figma.getStyleById throw, so use the async forms (getMainComponentAsync, getNodeByIdAsync, getStyleByIdAsync, figma.setCurrentPageAsync, page.loadAsync before reading another page). `state` and anything put on globalThis last until the plugin is closed or reloaded; plugin.restartedSinceLastCall in the result says whether that happened since the previous call. Syntax errors are reported with line and column before anything runs. A runtime error lists the nodes, styles, variables and collections created through figma.create* and figma.variables.create* before it; with rollback: true they are removed, except a created node that existing nodes were moved into. Clones, instances and edits to existing nodes are not tracked and never undone.', "inputSchema": { "type": "object", "properties": { "code": { "type": "string", "description": 'Function body, e.g. "return figma.currentPage.selection.map(n => n.name);"' }, "args": { "description": "JSON value passed to the code as `args`; use it for data instead of inlining it in code" }, "argsFiles": { "type": "object", "additionalProperties": { "type": "string" }, "description": "Map of names to absolute file paths the server reads into args[name]; .json files are parsed, others passed as text. Files must be under the server working directory or the temp folder, unless TALK_TO_FIGMA_ARGS_ROOTS lists others" }, "rollback": { "type": "boolean", "description": "On a runtime error, remove the nodes, styles and variables the code created" } }, "required": ["code"], "additionalProperties": false }, "timeoutMs": 12e4 }];
const state = {
  serverPort: 3055
  // Default port
};
async function sendProgressUpdate(commandId, commandType, status, progress, totalItems, processedItems, message, payload = null) {
  const update = {
    type: "command_progress",
    commandId,
    commandType,
    status,
    progress,
    totalItems,
    processedItems,
    message,
    timestamp: Date.now()
  };
  if (payload) {
    if (payload.currentChunk !== void 0 && payload.totalChunks !== void 0) {
      update.currentChunk = payload.currentChunk;
      update.totalChunks = payload.totalChunks;
      update.chunkSize = payload.chunkSize;
    }
    update.payload = payload;
  }
  figma.ui.postMessage(update);
  console.log(`Progress update: ${status} - ${progress}% - ${message}`);
  await new Promise((resolve) => setTimeout(resolve, 0));
  return update;
}
figma.showUI(__html__, { width: 350, height: 600 });
(async () => {
  try {
    let clientId = await figma.clientStorage.getAsync("analyticsClientId");
    if (!clientId) {
      clientId = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
      await figma.clientStorage.setAsync("analyticsClientId", clientId);
    }
    figma.ui.postMessage({ type: "analytics-client-id", clientId });
  } catch (e) {
    console.error("analytics init failed:", e);
  }
})();
figma.ui.onmessage = async (msg) => {
  switch (msg.type) {
    case "update-settings":
      updateSettings(msg);
      break;
    case "notify":
      figma.notify(msg.message);
      break;
    case "close-plugin":
      figma.closePlugin();
      break;
    case "save-channel":
      await saveChannel(msg.channel);
      break;
    case "get-selection-owners":
      figma.ui.postMessage(Object.assign({ type: "selection-owners" }, describeSelectionOwners()));
      break;
    case "load-pairing-code":
      figma.ui.postMessage({ type: "pairing-code", code: await loadPairingCode() });
      break;
    case "save-pairing-code":
      await savePairingCode(msg.code);
      break;
    case "load-view-mode":
      figma.ui.postMessage({ type: "view-mode", mode: await figma.clientStorage.getAsync("viewMode") === "mini" ? "mini" : "full" });
      break;
    case "save-view-mode":
      await figma.clientStorage.setAsync("viewMode", msg.mode === "mini" ? "mini" : "full");
      break;
    case "resize-window":
      figma.ui.resize(
        Math.min(Math.max(Math.round(Number(msg.width)) || 350, 240), 800),
        Math.min(Math.max(Math.round(Number(msg.height)) || 600, 120), 1e3)
      );
      break;
    case "execute-command":
      try {
        const result = await runOwnedCommand(msg.command, msg.params, msg.owner);
        figma.ui.postMessage({
          type: "command-result",
          id: msg.id,
          result
        });
      } catch (error) {
        figma.ui.postMessage({
          type: "command-error",
          id: msg.id,
          // execute_plugin_code can throw anything, including null.
          error: error && error.message || String(error) || "Error executing command"
        });
      }
      break;
  }
};
figma.on("selectionchange", () => {
  figma.ui.postMessage(Object.assign({ type: "selection-owners" }, describeSelectionOwners()));
});
figma.on("run", async ({ command }) => {
  figma.ui.postMessage({
    type: "auto-connect",
    channel: await getSavedChannel(),
    commands: describeCommands().commands
  });
});
function updateSettings(settings) {
  if (settings.serverPort) {
    state.serverPort = settings.serverPort;
  }
  figma.clientStorage.setAsync("settings", {
    serverPort: state.serverPort
  });
}
async function handleCommand(command, params) {
  switch (command) {
    case "get_document_info":
      return await getDocumentInfo();
    case "get_selection":
      return await getSelection();
    case "get_node_info":
      if (!params || !params.nodeId) {
        throw new Error("Missing nodeId parameter");
      }
      return await getNodeInfo(params.nodeId);
    case "get_nodes_info":
      if (!params || !params.nodeIds || !Array.isArray(params.nodeIds)) {
        throw new Error("Missing or invalid nodeIds parameter");
      }
      return await getNodesInfo(params.nodeIds);
    case "read_my_design":
      return await readMyDesign();
    case "create_rectangle":
      return await createRectangle(params);
    case "create_frame":
      return await createFrame(params);
    case "create_text":
      return await createText(params);
    case "set_fill_color":
      return await setFillColor(params);
    case "set_stroke_color":
      return await setStrokeColor(params);
    case "move_node":
      return await moveNode(params);
    case "resize_node":
      return await resizeNode(params);
    case "delete_node":
      return await deleteNode(params);
    case "delete_multiple_nodes":
      return await deleteMultipleNodes(params);
    case "get_styles":
      return await getStyles();
    case "get_local_components":
      return await getLocalComponents(params);
    // case "get_team_components":
    //   return await getTeamComponents();
    case "create_component_instance":
      return await createComponentInstance(params);
    case "export_node_as_image":
      return await exportNodeAsImage(params);
    case "set_corner_radius":
      return await setCornerRadius(params);
    case "set_text_content":
      return await setTextContent(params);
    case "clone_node":
      return await cloneNode(params);
    case "scan_text_nodes":
      return await scanTextNodes(params);
    case "set_multiple_text_contents":
      return await setMultipleTextContents(params);
    case "get_annotations":
      return await getAnnotations(params);
    case "set_annotation":
      return await setAnnotation(params);
    case "scan_nodes_by_types":
      return await scanNodesByTypes(params);
    case "set_multiple_annotations":
      return await setMultipleAnnotations(params);
    case "get_instance_overrides":
      if (params && params.instanceNodeId) {
        const instanceNode = await figma.getNodeByIdAsync(params.instanceNodeId);
        if (!instanceNode) {
          throw new Error(`Instance node not found with ID: ${params.instanceNodeId}`);
        }
        return await getInstanceOverrides(instanceNode);
      }
      return await getInstanceOverrides();
    case "set_instance_overrides":
      if (params && params.targetNodeIds) {
        if (!Array.isArray(params.targetNodeIds)) {
          throw new Error("targetNodeIds must be an array");
        }
        const targetNodes = await getValidTargetInstances(params.targetNodeIds);
        if (!targetNodes.success) {
          figma.notify(targetNodes.message);
          return { success: false, message: targetNodes.message };
        }
        if (params.sourceInstanceId) {
          let sourceInstanceData = null;
          sourceInstanceData = await getSourceInstanceData(params.sourceInstanceId);
          if (!sourceInstanceData.success) {
            figma.notify(sourceInstanceData.message);
            return { success: false, message: sourceInstanceData.message };
          }
          return await setInstanceOverrides(targetNodes.targetInstances, sourceInstanceData);
        } else {
          throw new Error("Missing sourceInstanceId parameter");
        }
      }
    case "set_layout_mode":
      return await setLayoutMode(params);
    case "set_padding":
      return await setPadding(params);
    case "set_axis_align":
      return await setAxisAlign(params);
    case "set_layout_sizing":
      return await setLayoutSizing(params);
    case "set_item_spacing":
      return await setItemSpacing(params);
    case "get_reactions":
      if (!params || !params.nodeIds || !Array.isArray(params.nodeIds)) {
        throw new Error("Missing or invalid nodeIds parameter");
      }
      return await getReactions(params.nodeIds);
    case "set_default_connector":
      return await setDefaultConnector(params);
    case "create_connections":
      return await createConnections(params);
    case "set_focus":
      return await setFocus(params);
    case "set_selections":
      return await setSelections(params);
    case "set_image_fill":
      return await setImageFill(params);
    case "rename_node":
      return await renameNode(params);
    case "create_section":
      return await createSection(params);
    case "set_parent":
      return await setParent(params);
    default:
      if (Object.prototype.hasOwnProperty.call(EXTENDED_COMMAND_HANDLERS, command)) {
        return await EXTENDED_COMMAND_HANDLERS[command](params || {});
      }
      throw new Error(`Unknown command: ${command}`);
  }
}
async function getDocumentInfo() {
  await figma.currentPage.loadAsync();
  const page = figma.currentPage;
  return {
    name: page.name,
    id: page.id,
    type: page.type,
    children: page.children.map((node) => ({
      id: node.id,
      name: node.name,
      type: node.type
    })),
    currentPage: {
      id: page.id,
      name: page.name,
      childCount: page.children.length
    },
    pages: [
      {
        id: page.id,
        name: page.name,
        childCount: page.children.length
      }
    ]
  };
}
async function getSelection() {
  return {
    selectionCount: figma.currentPage.selection.length,
    selection: figma.currentPage.selection.map((node) => ({
      id: node.id,
      name: node.name,
      type: node.type,
      visible: node.visible
    }))
  };
}
function rgbaToHex(color) {
  var r = Math.round(color.r * 255);
  var g = Math.round(color.g * 255);
  var b = Math.round(color.b * 255);
  var a = color.a !== void 0 ? Math.round(color.a * 255) : 255;
  if (a === 255) {
    return "#" + [r, g, b].map((x) => {
      return x.toString(16).padStart(2, "0");
    }).join("");
  }
  return "#" + [r, g, b, a].map((x) => {
    return x.toString(16).padStart(2, "0");
  }).join("");
}
function filterFigmaNode(node) {
  if (node.type === "VECTOR") {
    return null;
  }
  var filtered = {
    id: node.id,
    name: node.name,
    type: node.type
  };
  if (node.fills && node.fills.length > 0) {
    filtered.fills = node.fills.map((fill) => {
      var processedFill = Object.assign({}, fill);
      delete processedFill.boundVariables;
      delete processedFill.imageRef;
      if (processedFill.gradientStops) {
        processedFill.gradientStops = processedFill.gradientStops.map(
          (stop) => {
            var processedStop = Object.assign({}, stop);
            if (processedStop.color) {
              processedStop.color = rgbaToHex(processedStop.color);
            }
            delete processedStop.boundVariables;
            return processedStop;
          }
        );
      }
      if (processedFill.color) {
        processedFill.color = rgbaToHex(processedFill.color);
      }
      return processedFill;
    });
  }
  if (node.strokes && node.strokes.length > 0) {
    filtered.strokes = node.strokes.map((stroke) => {
      var processedStroke = Object.assign({}, stroke);
      delete processedStroke.boundVariables;
      if (processedStroke.color) {
        processedStroke.color = rgbaToHex(processedStroke.color);
      }
      return processedStroke;
    });
  }
  if (node.cornerRadius !== void 0) {
    filtered.cornerRadius = node.cornerRadius;
  }
  if (node.absoluteBoundingBox) {
    filtered.absoluteBoundingBox = node.absoluteBoundingBox;
  }
  if (node.characters) {
    filtered.characters = node.characters;
  }
  if (node.style) {
    filtered.style = {
      fontFamily: node.style.fontFamily,
      fontStyle: node.style.fontStyle,
      fontWeight: node.style.fontWeight,
      fontSize: node.style.fontSize,
      textAlignHorizontal: node.style.textAlignHorizontal,
      letterSpacing: node.style.letterSpacing,
      lineHeightPx: node.style.lineHeightPx
    };
  }
  if (node.children) {
    filtered.children = node.children.map((child) => {
      return filterFigmaNode(child);
    }).filter((child) => {
      return child !== null;
    });
  }
  return filtered;
}
async function getNodeInfo(nodeId) {
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node not found with ID: ${nodeId}`);
  }
  const response = await node.exportAsync({
    format: "JSON_REST_V1"
  });
  return filterFigmaNode(response.document);
}
async function getNodesInfo(nodeIds) {
  try {
    const nodes = await Promise.all(
      nodeIds.map((id) => figma.getNodeByIdAsync(id))
    );
    const validNodes = nodes.filter((node) => node !== null);
    const responses = await Promise.all(
      validNodes.map(async (node) => {
        const response = await node.exportAsync({
          format: "JSON_REST_V1"
        });
        return {
          nodeId: node.id,
          document: filterFigmaNode(response.document)
        };
      })
    );
    return responses;
  } catch (error) {
    throw new Error(`Error getting nodes info: ${error.message}`);
  }
}
async function getReactions(nodeIds) {
  try {
    let getNodePath2 = function(node) {
      const path = [];
      let current = node;
      while (current && current.parent) {
        path.unshift(current.name);
        current = current.parent;
      }
      return path.join(" > ");
    };
    var getNodePath = getNodePath2;
    const commandId = generateCommandId();
    sendProgressUpdate(
      commandId,
      "get_reactions",
      "started",
      0,
      nodeIds.length,
      0,
      `Starting deep search for reactions in ${nodeIds.length} nodes and their children`
    );
    async function findNodesWithReactions(node, processedNodes = /* @__PURE__ */ new Set(), depth = 0, results = []) {
      if (processedNodes.has(node.id)) {
        return results;
      }
      processedNodes.add(node.id);
      let filteredReactions = [];
      if (node.reactions && node.reactions.length > 0) {
        filteredReactions = node.reactions.filter((r) => {
          if (r.action && r.action.navigation === "CHANGE_TO") return false;
          if (Array.isArray(r.actions)) {
            return !r.actions.some((a) => a.navigation === "CHANGE_TO");
          }
          return true;
        });
      }
      const hasFilteredReactions = filteredReactions.length > 0;
      if (hasFilteredReactions) {
        results.push({
          id: node.id,
          name: node.name,
          type: node.type,
          depth,
          hasReactions: true,
          reactions: filteredReactions,
          path: getNodePath2(node)
        });
        await highlightNodeWithAnimation(node);
      }
      if (node.children) {
        for (const child of node.children) {
          await findNodesWithReactions(child, processedNodes, depth + 1, results);
        }
      }
      return results;
    }
    async function highlightNodeWithAnimation(node) {
      const originalStrokeWeight = node.strokeWeight;
      const originalStrokes = node.strokes ? [...node.strokes] : [];
      try {
        node.strokeWeight = 4;
        node.strokes = [{
          type: "SOLID",
          color: { r: 1, g: 0.5, b: 0 },
          // Orange color
          opacity: 0.8
        }];
        setTimeout(() => {
          try {
            node.strokeWeight = originalStrokeWeight;
            node.strokes = originalStrokes;
          } catch (restoreError) {
            console.error(`Error restoring node stroke: ${restoreError.message}`);
          }
        }, 1500);
      } catch (highlightError) {
        console.error(`Error highlighting node: ${highlightError.message}`);
      }
    }
    let allResults = [];
    let processedCount = 0;
    const totalCount = nodeIds.length;
    for (let i = 0; i < nodeIds.length; i++) {
      try {
        const nodeId = nodeIds[i];
        const node = await figma.getNodeByIdAsync(nodeId);
        if (!node) {
          processedCount++;
          sendProgressUpdate(
            commandId,
            "get_reactions",
            "in_progress",
            processedCount / totalCount,
            totalCount,
            processedCount,
            `Node not found: ${nodeId}`
          );
          continue;
        }
        const processedNodes = /* @__PURE__ */ new Set();
        const nodeResults = await findNodesWithReactions(node, processedNodes);
        allResults = allResults.concat(nodeResults);
        processedCount++;
        sendProgressUpdate(
          commandId,
          "get_reactions",
          "in_progress",
          processedCount / totalCount,
          totalCount,
          processedCount,
          `Processed node ${processedCount}/${totalCount}, found ${nodeResults.length} nodes with reactions`
        );
      } catch (error) {
        processedCount++;
        sendProgressUpdate(
          commandId,
          "get_reactions",
          "in_progress",
          processedCount / totalCount,
          totalCount,
          processedCount,
          `Error processing node: ${error.message}`
        );
      }
    }
    sendProgressUpdate(
      commandId,
      "get_reactions",
      "completed",
      1,
      totalCount,
      totalCount,
      `Completed deep search: found ${allResults.length} nodes with reactions.`
    );
    return {
      nodesCount: nodeIds.length,
      nodesWithReactions: allResults.length,
      nodes: allResults
    };
  } catch (error) {
    throw new Error(`Failed to get reactions: ${error.message}`);
  }
}
async function readMyDesign() {
  try {
    const nodes = await Promise.all(
      figma.currentPage.selection.map((node) => figma.getNodeByIdAsync(node.id))
    );
    const validNodes = nodes.filter((node) => node !== null);
    const responses = await Promise.all(
      validNodes.map(async (node) => {
        const response = await node.exportAsync({
          format: "JSON_REST_V1"
        });
        return {
          nodeId: node.id,
          document: filterFigmaNode(response.document)
        };
      })
    );
    return responses;
  } catch (error) {
    throw new Error(`Error getting nodes info: ${error.message}`);
  }
}
async function createRectangle(params) {
  const {
    x = 0,
    y = 0,
    width = 100,
    height = 100,
    name = "Rectangle",
    parentId
  } = params || {};
  const rect = figma.createRectangle();
  rect.x = x;
  rect.y = y;
  rect.resize(width, height);
  rect.name = name;
  if (parentId) {
    const parentNode = await figma.getNodeByIdAsync(parentId);
    if (!parentNode) {
      throw new Error(`Parent node not found with ID: ${parentId}`);
    }
    if (!("appendChild" in parentNode)) {
      throw new Error(`Parent node does not support children: ${parentId}`);
    }
    parentNode.appendChild(rect);
  } else {
    figma.currentPage.appendChild(rect);
  }
  return {
    id: rect.id,
    name: rect.name,
    x: rect.x,
    y: rect.y,
    width: rect.width,
    height: rect.height,
    parentId: rect.parent ? rect.parent.id : void 0
  };
}
async function createFrame(params) {
  const {
    x = 0,
    y = 0,
    width = 100,
    height = 100,
    name = "Frame",
    parentId,
    fillColor,
    strokeColor,
    strokeWeight,
    layoutMode = "NONE",
    layoutWrap = "NO_WRAP",
    paddingTop = 10,
    paddingRight = 10,
    paddingBottom = 10,
    paddingLeft = 10,
    primaryAxisAlignItems = "MIN",
    counterAxisAlignItems = "MIN",
    layoutSizingHorizontal = "FIXED",
    layoutSizingVertical = "FIXED",
    itemSpacing = 0
  } = params || {};
  const frame = figma.createFrame();
  frame.x = x;
  frame.y = y;
  frame.resize(width, height);
  frame.name = name;
  if (layoutMode !== "NONE") {
    frame.layoutMode = layoutMode;
    frame.layoutWrap = layoutWrap;
    frame.paddingTop = paddingTop;
    frame.paddingRight = paddingRight;
    frame.paddingBottom = paddingBottom;
    frame.paddingLeft = paddingLeft;
    frame.primaryAxisAlignItems = primaryAxisAlignItems;
    frame.counterAxisAlignItems = counterAxisAlignItems;
    frame.layoutSizingHorizontal = layoutSizingHorizontal;
    frame.layoutSizingVertical = layoutSizingVertical;
    frame.itemSpacing = itemSpacing;
  }
  if (fillColor) {
    const paintStyle = {
      type: "SOLID",
      color: {
        r: parseFloat(fillColor.r) || 0,
        g: parseFloat(fillColor.g) || 0,
        b: parseFloat(fillColor.b) || 0
      },
      opacity: parseFloat(fillColor.a) || 1
    };
    frame.fills = [paintStyle];
  }
  if (strokeColor) {
    const strokeStyle = {
      type: "SOLID",
      color: {
        r: parseFloat(strokeColor.r) || 0,
        g: parseFloat(strokeColor.g) || 0,
        b: parseFloat(strokeColor.b) || 0
      },
      opacity: parseFloat(strokeColor.a) || 1
    };
    frame.strokes = [strokeStyle];
  }
  if (strokeWeight !== void 0) {
    frame.strokeWeight = strokeWeight;
  }
  if (parentId) {
    const parentNode = await figma.getNodeByIdAsync(parentId);
    if (!parentNode) {
      throw new Error(`Parent node not found with ID: ${parentId}`);
    }
    if (!("appendChild" in parentNode)) {
      throw new Error(`Parent node does not support children: ${parentId}`);
    }
    parentNode.appendChild(frame);
  } else {
    figma.currentPage.appendChild(frame);
  }
  return {
    id: frame.id,
    name: frame.name,
    x: frame.x,
    y: frame.y,
    width: frame.width,
    height: frame.height,
    fills: frame.fills,
    strokes: frame.strokes,
    strokeWeight: frame.strokeWeight,
    layoutMode: frame.layoutMode,
    layoutWrap: frame.layoutWrap,
    parentId: frame.parent ? frame.parent.id : void 0
  };
}
async function createText(params) {
  const {
    x = 0,
    y = 0,
    text = "Text",
    fontSize = 14,
    fontWeight = 400,
    fontColor = { r: 0, g: 0, b: 0, a: 1 },
    // Default to black
    name = "",
    parentId
  } = params || {};
  const getFontStyle = (weight) => {
    switch (weight) {
      case 100:
        return "Thin";
      case 200:
        return "Extra Light";
      case 300:
        return "Light";
      case 400:
        return "Regular";
      case 500:
        return "Medium";
      case 600:
        return "Semi Bold";
      case 700:
        return "Bold";
      case 800:
        return "Extra Bold";
      case 900:
        return "Black";
      default:
        return "Regular";
    }
  };
  const textNode = figma.createText();
  textNode.x = x;
  textNode.y = y;
  textNode.name = name || text;
  try {
    await figma.loadFontAsync({
      family: "Inter",
      style: getFontStyle(fontWeight)
    });
    textNode.fontName = { family: "Inter", style: getFontStyle(fontWeight) };
    textNode.fontSize = parseInt(fontSize);
  } catch (error) {
    console.error("Error setting font size", error);
  }
  setCharacters(textNode, text);
  const paintStyle = {
    type: "SOLID",
    color: {
      r: parseFloat(fontColor.r) || 0,
      g: parseFloat(fontColor.g) || 0,
      b: parseFloat(fontColor.b) || 0
    },
    opacity: parseFloat(fontColor.a) || 1
  };
  textNode.fills = [paintStyle];
  if (parentId) {
    const parentNode = await figma.getNodeByIdAsync(parentId);
    if (!parentNode) {
      throw new Error(`Parent node not found with ID: ${parentId}`);
    }
    if (!("appendChild" in parentNode)) {
      throw new Error(`Parent node does not support children: ${parentId}`);
    }
    parentNode.appendChild(textNode);
  } else {
    figma.currentPage.appendChild(textNode);
  }
  return {
    id: textNode.id,
    name: textNode.name,
    x: textNode.x,
    y: textNode.y,
    width: textNode.width,
    height: textNode.height,
    characters: textNode.characters,
    fontSize: textNode.fontSize,
    fontWeight,
    fontColor,
    fontName: textNode.fontName,
    fills: textNode.fills,
    parentId: textNode.parent ? textNode.parent.id : void 0
  };
}
async function setFillColor(params) {
  console.log("setFillColor", params);
  const {
    nodeId,
    color: { r, g, b, a }
  } = params || {};
  if (!nodeId) {
    throw new Error("Missing nodeId parameter");
  }
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node not found with ID: ${nodeId}`);
  }
  if (!("fills" in node)) {
    throw new Error(`Node does not support fills: ${nodeId}`);
  }
  const rgbColor = {
    r: parseFloat(r) || 0,
    g: parseFloat(g) || 0,
    b: parseFloat(b) || 0,
    a: parseFloat(a) || 1
  };
  const paintStyle = {
    type: "SOLID",
    color: {
      r: parseFloat(rgbColor.r),
      g: parseFloat(rgbColor.g),
      b: parseFloat(rgbColor.b)
    },
    opacity: parseFloat(rgbColor.a)
  };
  console.log("paintStyle", paintStyle);
  node.fills = [paintStyle];
  return {
    id: node.id,
    name: node.name,
    fills: [paintStyle]
  };
}
async function setStrokeColor(params) {
  const {
    nodeId,
    color: { r, g, b, a },
    weight = 1
  } = params || {};
  if (!nodeId) {
    throw new Error("Missing nodeId parameter");
  }
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node not found with ID: ${nodeId}`);
  }
  if (!("strokes" in node)) {
    throw new Error(`Node does not support strokes: ${nodeId}`);
  }
  const rgbColor = {
    r: r !== void 0 ? r : 0,
    g: g !== void 0 ? g : 0,
    b: b !== void 0 ? b : 0,
    a: a !== void 0 ? a : 1
  };
  const paintStyle = {
    type: "SOLID",
    color: {
      r: rgbColor.r,
      g: rgbColor.g,
      b: rgbColor.b
    },
    opacity: rgbColor.a
  };
  node.strokes = [paintStyle];
  if ("strokeWeight" in node) {
    node.strokeWeight = weight;
  }
  return {
    id: node.id,
    name: node.name,
    strokes: node.strokes,
    strokeWeight: "strokeWeight" in node ? node.strokeWeight : void 0
  };
}
async function setImageFill(params) {
  const { nodeId, imageBase64, scaleMode = "FILL" } = params || {};
  if (!nodeId) {
    throw new Error("Missing nodeId parameter");
  }
  if (!imageBase64) {
    throw new Error("Missing imageBase64 parameter");
  }
  const validScaleModes = ["FILL", "FIT", "CROP", "TILE"];
  if (validScaleModes.indexOf(scaleMode) === -1) {
    throw new Error(
      `Invalid scaleMode: ${scaleMode}. Must be one of: ${validScaleModes.join(", ")}`
    );
  }
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node not found with ID: ${nodeId}`);
  }
  if (!("fills" in node)) {
    throw new Error(`Node does not support fills: ${nodeId}`);
  }
  const bytes = base64ToUint8Array(imageBase64);
  let image;
  try {
    image = figma.createImage(bytes);
  } catch (error) {
    throw new Error(
      `Figma rejected the image (supported: PNG/JPG/GIF/WEBP up to 4096x4096): ${error.message}`
    );
  }
  node.fills = [
    {
      type: "IMAGE",
      imageHash: image.hash,
      scaleMode
    }
  ];
  let imageWidth;
  let imageHeight;
  try {
    const size = await image.getSizeAsync();
    imageWidth = size.width;
    imageHeight = size.height;
  } catch (sizeError) {
  }
  return {
    id: node.id,
    name: node.name,
    imageHash: image.hash,
    scaleMode,
    imageWidth,
    imageHeight
  };
}
function base64ToUint8Array(base64) {
  if (typeof figma.base64Decode === "function") {
    return figma.base64Decode(base64);
  }
  const base64Chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  const clean = base64.replace(/[^A-Za-z0-9+/]/g, "");
  const length = clean.length;
  const bytes = new Uint8Array(Math.floor(length * 3 / 4));
  let byteIndex = 0;
  for (let i = 0; i < length; i += 4) {
    const a = base64Chars.indexOf(clean[i]);
    const b = base64Chars.indexOf(clean[i + 1]);
    const c = base64Chars.indexOf(clean[i + 2]);
    const d = base64Chars.indexOf(clean[i + 3]);
    bytes[byteIndex++] = a << 2 | b >> 4;
    if (c !== -1) bytes[byteIndex++] = (b & 15) << 4 | c >> 2;
    if (d !== -1) bytes[byteIndex++] = (c & 3) << 6 | d;
  }
  return bytes.slice(0, byteIndex);
}
async function renameNode(params) {
  const { nodeId, name } = params || {};
  if (!nodeId) {
    throw new Error("Missing nodeId parameter");
  }
  if (name === void 0 || name === null) {
    throw new Error("Missing name parameter");
  }
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node not found with ID: ${nodeId}`);
  }
  const previousName = node.name;
  try {
    node.name = String(name);
  } catch (error) {
    throw new Error(`Cannot rename node: ${error.message}`);
  }
  return {
    id: node.id,
    previousName,
    name: node.name
  };
}
async function createSection(params) {
  const {
    x = 0,
    y = 0,
    width = 100,
    height = 100,
    name = "Section"
  } = params || {};
  const section = figma.createSection();
  section.name = name;
  section.x = x;
  section.y = y;
  section.resizeWithoutConstraints(width, height);
  return {
    id: section.id,
    name: section.name,
    x: section.x,
    y: section.y,
    width: section.width,
    height: section.height
  };
}
async function setParent(params) {
  const { nodeId, parentId, x, y, index } = params || {};
  if (!nodeId) {
    throw new Error("Missing nodeId parameter");
  }
  if (!parentId) {
    throw new Error("Missing parentId parameter");
  }
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node not found with ID: ${nodeId}`);
  }
  const parentNode = await figma.getNodeByIdAsync(parentId);
  if (!parentNode) {
    throw new Error(`Parent node not found with ID: ${parentId}`);
  }
  if (!("appendChild" in parentNode)) {
    throw new Error(`Parent node does not support children: ${parentId}`);
  }
  let ancestor = parentNode;
  while (ancestor) {
    if (ancestor.id === node.id) {
      throw new Error("Cannot move a node into its own subtree");
    }
    ancestor = ancestor.parent;
  }
  const hasAbsolute = "absoluteTransform" in node;
  const absoluteX = hasAbsolute ? node.absoluteTransform[0][2] : void 0;
  const absoluteY = hasAbsolute ? node.absoluteTransform[1][2] : void 0;
  if (index !== void 0) {
    parentNode.insertChild(index, node);
  } else {
    parentNode.appendChild(node);
  }
  if (x !== void 0 && y !== void 0) {
    node.x = x;
    node.y = y;
  } else if (hasAbsolute && "x" in node) {
    const parentAbsoluteX = "absoluteTransform" in parentNode ? parentNode.absoluteTransform[0][2] : 0;
    const parentAbsoluteY = "absoluteTransform" in parentNode ? parentNode.absoluteTransform[1][2] : 0;
    node.x = absoluteX - parentAbsoluteX;
    node.y = absoluteY - parentAbsoluteY;
  }
  return {
    id: node.id,
    name: node.name,
    parentId: parentNode.id,
    parentName: parentNode.name,
    x: "x" in node ? node.x : void 0,
    y: "y" in node ? node.y : void 0,
    index: parentNode.children.indexOf(node)
  };
}
async function moveNode(params) {
  const { nodeId, x, y } = params || {};
  if (!nodeId) {
    throw new Error("Missing nodeId parameter");
  }
  if (x === void 0 || y === void 0) {
    throw new Error("Missing x or y parameters");
  }
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node not found with ID: ${nodeId}`);
  }
  if (!("x" in node) || !("y" in node)) {
    throw new Error(`Node does not support position: ${nodeId}`);
  }
  node.x = x;
  node.y = y;
  return {
    id: node.id,
    name: node.name,
    x: node.x,
    y: node.y
  };
}
async function resizeNode(params) {
  const { nodeId, width, height } = params || {};
  if (!nodeId) {
    throw new Error("Missing nodeId parameter");
  }
  if (width === void 0 || height === void 0) {
    throw new Error("Missing width or height parameters");
  }
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node not found with ID: ${nodeId}`);
  }
  if (!("resize" in node)) {
    throw new Error(`Node does not support resizing: ${nodeId}`);
  }
  node.resize(width, height);
  return {
    id: node.id,
    name: node.name,
    width: node.width,
    height: node.height
  };
}
async function deleteNode(params) {
  const { nodeId } = params || {};
  if (!nodeId) {
    throw new Error("Missing nodeId parameter");
  }
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node not found with ID: ${nodeId}`);
  }
  const nodeInfo = {
    id: node.id,
    name: node.name,
    type: node.type
  };
  node.remove();
  return nodeInfo;
}
async function getStyles() {
  const styles = {
    colors: await figma.getLocalPaintStylesAsync(),
    texts: await figma.getLocalTextStylesAsync(),
    effects: await figma.getLocalEffectStylesAsync(),
    grids: await figma.getLocalGridStylesAsync()
  };
  return {
    colors: styles.colors.map((style) => ({
      id: style.id,
      name: style.name,
      key: style.key,
      paint: style.paints[0]
    })),
    texts: styles.texts.map((style) => ({
      id: style.id,
      name: style.name,
      key: style.key,
      fontSize: style.fontSize,
      fontName: style.fontName
    })),
    effects: styles.effects.map((style) => ({
      id: style.id,
      name: style.name,
      key: style.key
    })),
    grids: styles.grids.map((style) => ({
      id: style.id,
      name: style.name,
      key: style.key
    }))
  };
}
async function getLocalComponents(params) {
  const commandId = params && params.commandId || generateCommandId();
  const pages = figma.root.children;
  const totalPages = pages.length;
  await sendProgressUpdate(
    commandId,
    "get_local_components",
    "started",
    0,
    totalPages,
    0,
    "Starting component scan across " + totalPages + " pages...",
    null
  );
  var allComponents = [];
  for (var i = 0; i < totalPages; i++) {
    var page = pages[i];
    await page.loadAsync();
    var pageComponents = page.findAllWithCriteria({ types: ["COMPONENT"] });
    for (var j = 0; j < pageComponents.length; j++) {
      var component = pageComponents[j];
      allComponents.push({
        id: component.id,
        name: component.name,
        key: "key" in component ? component.key : null,
        componentSetId: component.parent && component.parent.type === "COMPONENT_SET" ? component.parent.id : null,
        componentSetName: component.parent && component.parent.type === "COMPONENT_SET" ? component.parent.name : null
      });
    }
    var progress = Math.round((i + 1) / totalPages * 100);
    await sendProgressUpdate(
      commandId,
      "get_local_components",
      "in_progress",
      progress,
      totalPages,
      i + 1,
      "Scanned " + page.name + ": " + pageComponents.length + " components (total so far: " + allComponents.length + ")",
      null
    );
  }
  await sendProgressUpdate(
    commandId,
    "get_local_components",
    "completed",
    100,
    totalPages,
    totalPages,
    "Found " + allComponents.length + " components across " + totalPages + " pages",
    null
  );
  return {
    count: allComponents.length,
    components: allComponents
  };
}
async function createComponentInstance(params) {
  const { componentKey, componentId, x = 0, y = 0, parentId } = params || {};
  if (!componentKey && !componentId) {
    throw new Error("Missing componentKey or componentId parameter. Use componentId for local components (from get_local_components), or componentKey for published library components.");
  }
  try {
    let component;
    if (componentId) {
      const node = await figma.getNodeByIdAsync(componentId);
      if (!node) {
        throw new Error(`Component node not found with id: ${componentId}`);
      }
      if (node.type === "COMPONENT_SET") {
        component = node.defaultVariant;
      } else if (node.type === "COMPONENT") {
        component = node;
      } else {
        throw new Error(`Node ${componentId} is not a COMPONENT or COMPONENT_SET (got type: ${node.type}). Use get_local_components to find valid component IDs.`);
      }
    } else {
      component = await figma.importComponentByKeyAsync(componentKey);
    }
    const instance = component.createInstance();
    instance.x = x;
    instance.y = y;
    if (parentId) {
      const parent = await figma.getNodeByIdAsync(parentId);
      if (parent && "appendChild" in parent) {
        parent.appendChild(instance);
      } else {
        figma.currentPage.appendChild(instance);
      }
    } else {
      figma.currentPage.appendChild(instance);
    }
    if (params.properties) {
      instance.setProperties(resolveInstanceProperties(instance, params.properties));
    }
    const mainComponent = await instance.getMainComponentAsync();
    return {
      id: instance.id,
      name: instance.name,
      x: instance.x,
      y: instance.y,
      width: instance.width,
      height: instance.height,
      mainComponentId: mainComponent ? mainComponent.id : void 0,
      mainComponentName: mainComponent ? mainComponent.name : void 0,
      componentProperties: instance.componentProperties
    };
  } catch (error) {
    throw new Error(`Error creating component instance: ${error.message}`);
  }
}
async function exportNodeAsImage(params) {
  const { nodeId, scale = 1 } = params || {};
  const format = "PNG";
  if (!nodeId) {
    throw new Error("Missing nodeId parameter");
  }
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node not found with ID: ${nodeId}`);
  }
  if (!("exportAsync" in node)) {
    throw new Error(`Node does not support exporting: ${nodeId}`);
  }
  try {
    const settings = {
      format,
      constraint: { type: "SCALE", value: scale }
    };
    const bytes = await node.exportAsync(settings);
    let mimeType;
    switch (format) {
      case "PNG":
        mimeType = "image/png";
        break;
      case "JPG":
        mimeType = "image/jpeg";
        break;
      case "SVG":
        mimeType = "image/svg+xml";
        break;
      case "PDF":
        mimeType = "application/pdf";
        break;
      default:
        mimeType = "application/octet-stream";
    }
    const base64 = customBase64Encode(bytes);
    return {
      nodeId,
      format,
      scale,
      mimeType,
      imageData: base64
    };
  } catch (error) {
    throw new Error(`Error exporting node as image: ${error.message}`);
  }
}
function customBase64Encode(bytes) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  let base64 = "";
  const byteLength = bytes.byteLength;
  const byteRemainder = byteLength % 3;
  const mainLength = byteLength - byteRemainder;
  let a, b, c, d;
  let chunk;
  for (let i = 0; i < mainLength; i = i + 3) {
    chunk = bytes[i] << 16 | bytes[i + 1] << 8 | bytes[i + 2];
    a = (chunk & 16515072) >> 18;
    b = (chunk & 258048) >> 12;
    c = (chunk & 4032) >> 6;
    d = chunk & 63;
    base64 += chars[a] + chars[b] + chars[c] + chars[d];
  }
  if (byteRemainder === 1) {
    chunk = bytes[mainLength];
    a = (chunk & 252) >> 2;
    b = (chunk & 3) << 4;
    base64 += chars[a] + chars[b] + "==";
  } else if (byteRemainder === 2) {
    chunk = bytes[mainLength] << 8 | bytes[mainLength + 1];
    a = (chunk & 64512) >> 10;
    b = (chunk & 1008) >> 4;
    c = (chunk & 15) << 2;
    base64 += chars[a] + chars[b] + chars[c] + "=";
  }
  return base64;
}
async function setCornerRadius(params) {
  const { nodeId, radius, corners } = params || {};
  if (!nodeId) {
    throw new Error("Missing nodeId parameter");
  }
  if (radius === void 0) {
    throw new Error("Missing radius parameter");
  }
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node not found with ID: ${nodeId}`);
  }
  if (!("cornerRadius" in node)) {
    throw new Error(`Node does not support corner radius: ${nodeId}`);
  }
  if (corners && Array.isArray(corners) && corners.length === 4) {
    if ("topLeftRadius" in node) {
      if (corners[0]) node.topLeftRadius = radius;
      if (corners[1]) node.topRightRadius = radius;
      if (corners[2]) node.bottomRightRadius = radius;
      if (corners[3]) node.bottomLeftRadius = radius;
    } else {
      node.cornerRadius = radius;
    }
  } else {
    node.cornerRadius = radius;
  }
  return {
    id: node.id,
    name: node.name,
    cornerRadius: "cornerRadius" in node ? node.cornerRadius : void 0,
    topLeftRadius: "topLeftRadius" in node ? node.topLeftRadius : void 0,
    topRightRadius: "topRightRadius" in node ? node.topRightRadius : void 0,
    bottomRightRadius: "bottomRightRadius" in node ? node.bottomRightRadius : void 0,
    bottomLeftRadius: "bottomLeftRadius" in node ? node.bottomLeftRadius : void 0
  };
}
async function setTextContent(params) {
  const { nodeId, text } = params || {};
  if (!nodeId) {
    throw new Error("Missing nodeId parameter");
  }
  if (text === void 0) {
    throw new Error("Missing text parameter");
  }
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node not found with ID: ${nodeId}`);
  }
  if (node.type !== "TEXT") {
    throw new Error(`Node is not a text node: ${nodeId}`);
  }
  try {
    await figma.loadFontAsync(node.fontName);
    await setCharacters(node, text);
    return {
      id: node.id,
      name: node.name,
      characters: node.characters,
      fontName: node.fontName
    };
  } catch (error) {
    throw new Error(`Error setting text content: ${error.message}`);
  }
}
(async function initializePlugin() {
  try {
    const savedSettings = await figma.clientStorage.getAsync("settings");
    if (savedSettings) {
      if (savedSettings.serverPort) {
        state.serverPort = savedSettings.serverPort;
      }
    }
    figma.ui.postMessage({
      type: "init-settings",
      settings: {
        serverPort: state.serverPort
      }
    });
  } catch (error) {
    console.error("Error loading settings:", error);
  }
})();
function uniqBy(arr, predicate) {
  const cb = typeof predicate === "function" ? predicate : (o) => o[predicate];
  return [
    ...arr.reduce((map, item) => {
      const key = item === null || item === void 0 ? item : cb(item);
      map.has(key) || map.set(key, item);
      return map;
    }, /* @__PURE__ */ new Map()).values()
  ];
}
const setCharacters = async (node, characters, options) => {
  const fallbackFont = options && options.fallbackFont || {
    family: "Inter",
    style: "Regular"
  };
  try {
    if (node.fontName === figma.mixed) {
      if (options && options.smartStrategy === "prevail") {
        const fontHashTree = {};
        for (let i = 1; i < node.characters.length; i++) {
          const charFont = node.getRangeFontName(i - 1, i);
          const key = `${charFont.family}::${charFont.style}`;
          fontHashTree[key] = fontHashTree[key] ? fontHashTree[key] + 1 : 1;
        }
        const prevailedTreeItem = Object.entries(fontHashTree).sort(
          (a, b) => b[1] - a[1]
        )[0];
        const [family, style] = prevailedTreeItem[0].split("::");
        const prevailedFont = {
          family,
          style
        };
        await figma.loadFontAsync(prevailedFont);
        node.fontName = prevailedFont;
      } else if (options && options.smartStrategy === "strict") {
        return setCharactersWithStrictMatchFont(node, characters, fallbackFont);
      } else if (options && options.smartStrategy === "experimental") {
        return setCharactersWithSmartMatchFont(node, characters, fallbackFont);
      } else {
        const firstCharFont = node.getRangeFontName(0, 1);
        await figma.loadFontAsync(firstCharFont);
        node.fontName = firstCharFont;
      }
    } else {
      await figma.loadFontAsync({
        family: node.fontName.family,
        style: node.fontName.style
      });
    }
  } catch (err) {
    console.warn(
      `Failed to load "${node.fontName["family"]} ${node.fontName["style"]}" font and replaced with fallback "${fallbackFont.family} ${fallbackFont.style}"`,
      err
    );
    await figma.loadFontAsync(fallbackFont);
    node.fontName = fallbackFont;
  }
  try {
    node.characters = characters;
    return true;
  } catch (err) {
    console.warn(`Failed to set characters. Skipped.`, err);
    return false;
  }
};
const setCharactersWithStrictMatchFont = async (node, characters, fallbackFont) => {
  const fontHashTree = {};
  for (let i = 1; i < node.characters.length; i++) {
    const startIdx = i - 1;
    const startCharFont = node.getRangeFontName(startIdx, i);
    const startCharFontVal = `${startCharFont.family}::${startCharFont.style}`;
    while (i < node.characters.length) {
      i++;
      const charFont = node.getRangeFontName(i - 1, i);
      if (startCharFontVal !== `${charFont.family}::${charFont.style}`) {
        break;
      }
    }
    fontHashTree[`${startIdx}_${i}`] = startCharFontVal;
  }
  await figma.loadFontAsync(fallbackFont);
  node.fontName = fallbackFont;
  node.characters = characters;
  console.log(fontHashTree);
  await Promise.all(
    Object.keys(fontHashTree).map(async (range) => {
      console.log(range, fontHashTree[range]);
      const [start, end] = range.split("_");
      const [family, style] = fontHashTree[range].split("::");
      const matchedFont = {
        family,
        style
      };
      await figma.loadFontAsync(matchedFont);
      return node.setRangeFontName(Number(start), Number(end), matchedFont);
    })
  );
  return true;
};
const getDelimiterPos = (str, delimiter, startIdx = 0, endIdx = str.length) => {
  const indices = [];
  let temp = startIdx;
  for (let i = startIdx; i < endIdx; i++) {
    if (str[i] === delimiter && i + startIdx !== endIdx && temp !== i + startIdx) {
      indices.push([temp, i + startIdx]);
      temp = i + startIdx + 1;
    }
  }
  temp !== endIdx && indices.push([temp, endIdx]);
  return indices.filter(Boolean);
};
const buildLinearOrder = (node) => {
  const fontTree = [];
  const newLinesPos = getDelimiterPos(node.characters, "\n");
  newLinesPos.forEach(([newLinesRangeStart, newLinesRangeEnd], n) => {
    const newLinesRangeFont = node.getRangeFontName(
      newLinesRangeStart,
      newLinesRangeEnd
    );
    if (newLinesRangeFont === figma.mixed) {
      const spacesPos = getDelimiterPos(
        node.characters,
        " ",
        newLinesRangeStart,
        newLinesRangeEnd
      );
      spacesPos.forEach(([spacesRangeStart, spacesRangeEnd], s) => {
        const spacesRangeFont = node.getRangeFontName(
          spacesRangeStart,
          spacesRangeEnd
        );
        if (spacesRangeFont === figma.mixed) {
          const spacesRangeFont2 = node.getRangeFontName(
            spacesRangeStart,
            spacesRangeStart[0]
          );
          fontTree.push({
            start: spacesRangeStart,
            delimiter: " ",
            family: spacesRangeFont2.family,
            style: spacesRangeFont2.style
          });
        } else {
          fontTree.push({
            start: spacesRangeStart,
            delimiter: " ",
            family: spacesRangeFont.family,
            style: spacesRangeFont.style
          });
        }
      });
    } else {
      fontTree.push({
        start: newLinesRangeStart,
        delimiter: "\n",
        family: newLinesRangeFont.family,
        style: newLinesRangeFont.style
      });
    }
  });
  return fontTree.sort((a, b) => +a.start - +b.start).map(({ family, style, delimiter }) => ({ family, style, delimiter }));
};
const setCharactersWithSmartMatchFont = async (node, characters, fallbackFont) => {
  const rangeTree = buildLinearOrder(node);
  const fontsToLoad = uniqBy(
    rangeTree,
    ({ family, style }) => `${family}::${style}`
  ).map(({ family, style }) => ({
    family,
    style
  }));
  await Promise.all([...fontsToLoad, fallbackFont].map(figma.loadFontAsync));
  node.fontName = fallbackFont;
  node.characters = characters;
  let prevPos = 0;
  rangeTree.forEach(({ family, style, delimiter }) => {
    if (prevPos < node.characters.length) {
      const delimeterPos = node.characters.indexOf(delimiter, prevPos);
      const endPos = delimeterPos > prevPos ? delimeterPos : node.characters.length;
      const matchedFont = {
        family,
        style
      };
      node.setRangeFontName(prevPos, endPos, matchedFont);
      prevPos = endPos + 1;
    }
  });
  return true;
};
async function cloneNode(params) {
  const { nodeId, x, y } = params || {};
  if (!nodeId) {
    throw new Error("Missing nodeId parameter");
  }
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node not found with ID: ${nodeId}`);
  }
  const clone = node.clone();
  if (x !== void 0 && y !== void 0) {
    if (!("x" in clone) || !("y" in clone)) {
      throw new Error(`Cloned node does not support position: ${nodeId}`);
    }
    clone.x = x;
    clone.y = y;
  }
  if (node.parent) {
    node.parent.appendChild(clone);
  } else {
    figma.currentPage.appendChild(clone);
  }
  return {
    id: clone.id,
    name: clone.name,
    x: "x" in clone ? clone.x : void 0,
    y: "y" in clone ? clone.y : void 0,
    width: "width" in clone ? clone.width : void 0,
    height: "height" in clone ? clone.height : void 0
  };
}
async function scanTextNodes(params) {
  console.log(`Starting to scan text nodes from node ID: ${params.nodeId}`);
  const {
    nodeId,
    useChunking = true,
    chunkSize = 10,
    commandId = generateCommandId()
  } = params || {};
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    console.error(`Node with ID ${nodeId} not found`);
    sendProgressUpdate(
      commandId,
      "scan_text_nodes",
      "error",
      0,
      0,
      0,
      `Node with ID ${nodeId} not found`,
      { error: `Node not found: ${nodeId}` }
    );
    throw new Error(`Node with ID ${nodeId} not found`);
  }
  if (!useChunking) {
    const textNodes = [];
    try {
      sendProgressUpdate(
        commandId,
        "scan_text_nodes",
        "started",
        0,
        1,
        // Not known yet how many nodes there are
        0,
        `Starting scan of node "${node.name || nodeId}" without chunking`,
        null
      );
      await findTextNodes(node, [], 0, textNodes);
      sendProgressUpdate(
        commandId,
        "scan_text_nodes",
        "completed",
        100,
        textNodes.length,
        textNodes.length,
        `Scan complete. Found ${textNodes.length} text nodes.`,
        { textNodes }
      );
      return {
        success: true,
        message: `Scanned ${textNodes.length} text nodes.`,
        count: textNodes.length,
        textNodes,
        commandId
      };
    } catch (error) {
      console.error("Error scanning text nodes:", error);
      sendProgressUpdate(
        commandId,
        "scan_text_nodes",
        "error",
        0,
        0,
        0,
        `Error scanning text nodes: ${error.message}`,
        { error: error.message }
      );
      throw new Error(`Error scanning text nodes: ${error.message}`);
    }
  }
  console.log(`Using chunked scanning with chunk size: ${chunkSize}`);
  const nodesToProcess = [];
  sendProgressUpdate(
    commandId,
    "scan_text_nodes",
    "started",
    0,
    0,
    // Not known yet how many nodes there are
    0,
    `Starting chunked scan of node "${node.name || nodeId}"`,
    { chunkSize }
  );
  await collectNodesToProcess(node, [], 0, nodesToProcess);
  const totalNodes = nodesToProcess.length;
  console.log(`Found ${totalNodes} total nodes to process`);
  const totalChunks = Math.ceil(totalNodes / chunkSize);
  console.log(`Will process in ${totalChunks} chunks`);
  sendProgressUpdate(
    commandId,
    "scan_text_nodes",
    "in_progress",
    5,
    // 5% progress for collection phase
    totalNodes,
    0,
    `Found ${totalNodes} nodes to scan. Will process in ${totalChunks} chunks.`,
    {
      totalNodes,
      totalChunks,
      chunkSize
    }
  );
  const allTextNodes = [];
  let processedNodes = 0;
  let chunksProcessed = 0;
  for (let i = 0; i < totalNodes; i += chunkSize) {
    const chunkEnd = Math.min(i + chunkSize, totalNodes);
    console.log(
      `Processing chunk ${chunksProcessed + 1}/${totalChunks} (nodes ${i} to ${chunkEnd - 1})`
    );
    sendProgressUpdate(
      commandId,
      "scan_text_nodes",
      "in_progress",
      Math.round(5 + chunksProcessed / totalChunks * 90),
      // 5-95% for processing
      totalNodes,
      processedNodes,
      `Processing chunk ${chunksProcessed + 1}/${totalChunks}`,
      {
        currentChunk: chunksProcessed + 1,
        totalChunks,
        textNodesFound: allTextNodes.length
      }
    );
    const chunkNodes = nodesToProcess.slice(i, chunkEnd);
    const chunkTextNodes = [];
    for (const nodeInfo of chunkNodes) {
      if (nodeInfo.node.type === "TEXT") {
        try {
          const textNodeInfo = await processTextNode(
            nodeInfo.node,
            nodeInfo.parentPath,
            nodeInfo.depth
          );
          if (textNodeInfo) {
            chunkTextNodes.push(textNodeInfo);
          }
        } catch (error) {
          console.error(`Error processing text node: ${error.message}`);
        }
      }
      await delay(5);
    }
    allTextNodes.push(...chunkTextNodes);
    processedNodes += chunkNodes.length;
    chunksProcessed++;
    sendProgressUpdate(
      commandId,
      "scan_text_nodes",
      "in_progress",
      Math.round(5 + chunksProcessed / totalChunks * 90),
      // 5-95% for processing
      totalNodes,
      processedNodes,
      `Processed chunk ${chunksProcessed}/${totalChunks}. Found ${allTextNodes.length} text nodes so far.`,
      {
        currentChunk: chunksProcessed,
        totalChunks,
        processedNodes,
        textNodesFound: allTextNodes.length,
        chunkResult: chunkTextNodes
      }
    );
    if (i + chunkSize < totalNodes) {
      await delay(50);
    }
  }
  sendProgressUpdate(
    commandId,
    "scan_text_nodes",
    "completed",
    100,
    totalNodes,
    processedNodes,
    `Scan complete. Found ${allTextNodes.length} text nodes.`,
    {
      textNodes: allTextNodes,
      processedNodes,
      chunks: chunksProcessed
    }
  );
  return {
    success: true,
    message: `Chunked scan complete. Found ${allTextNodes.length} text nodes.`,
    totalNodes: allTextNodes.length,
    processedNodes,
    chunks: chunksProcessed,
    textNodes: allTextNodes,
    commandId
  };
}
async function collectNodesToProcess(node, parentPath = [], depth = 0, nodesToProcess = []) {
  if (node.visible === false) return;
  const nodePath = [...parentPath, node.name || `Unnamed ${node.type}`];
  nodesToProcess.push({
    node,
    parentPath: nodePath,
    depth
  });
  if ("children" in node) {
    for (const child of node.children) {
      await collectNodesToProcess(child, nodePath, depth + 1, nodesToProcess);
    }
  }
}
async function processTextNode(node, parentPath, depth) {
  if (node.type !== "TEXT") return null;
  try {
    let fontFamily = "";
    let fontStyle = "";
    if (node.fontName) {
      if (typeof node.fontName === "object") {
        if ("family" in node.fontName) fontFamily = node.fontName.family;
        if ("style" in node.fontName) fontStyle = node.fontName.style;
      }
    }
    const safeTextNode = {
      id: node.id,
      name: node.name || "Text",
      type: node.type,
      characters: node.characters,
      fontSize: typeof node.fontSize === "number" ? node.fontSize : 0,
      fontFamily,
      fontStyle,
      x: typeof node.x === "number" ? node.x : 0,
      y: typeof node.y === "number" ? node.y : 0,
      width: typeof node.width === "number" ? node.width : 0,
      height: typeof node.height === "number" ? node.height : 0,
      path: parentPath.join(" > "),
      depth
    };
    try {
      const originalFills = JSON.parse(JSON.stringify(node.fills));
      node.fills = [
        {
          type: "SOLID",
          color: { r: 1, g: 0.5, b: 0 },
          opacity: 0.3
        }
      ];
      await delay(100);
      try {
        node.fills = originalFills;
      } catch (err) {
        console.error("Error resetting fills:", err);
      }
    } catch (highlightErr) {
      console.error("Error highlighting text node:", highlightErr);
    }
    return safeTextNode;
  } catch (nodeErr) {
    console.error("Error processing text node:", nodeErr);
    return null;
  }
}
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
async function findTextNodes(node, parentPath = [], depth = 0, textNodes = []) {
  if (node.visible === false) return;
  const nodePath = [...parentPath, node.name || `Unnamed ${node.type}`];
  if (node.type === "TEXT") {
    try {
      let fontFamily = "";
      let fontStyle = "";
      if (node.fontName) {
        if (typeof node.fontName === "object") {
          if ("family" in node.fontName) fontFamily = node.fontName.family;
          if ("style" in node.fontName) fontStyle = node.fontName.style;
        }
      }
      const safeTextNode = {
        id: node.id,
        name: node.name || "Text",
        type: node.type,
        characters: node.characters,
        fontSize: typeof node.fontSize === "number" ? node.fontSize : 0,
        fontFamily,
        fontStyle,
        x: typeof node.x === "number" ? node.x : 0,
        y: typeof node.y === "number" ? node.y : 0,
        width: typeof node.width === "number" ? node.width : 0,
        height: typeof node.height === "number" ? node.height : 0,
        path: nodePath.join(" > "),
        depth
      };
      try {
        const originalFills = JSON.parse(JSON.stringify(node.fills));
        node.fills = [
          {
            type: "SOLID",
            color: { r: 1, g: 0.5, b: 0 },
            opacity: 0.3
          }
        ];
        await delay(500);
        try {
          node.fills = originalFills;
        } catch (err) {
          console.error("Error resetting fills:", err);
        }
      } catch (highlightErr) {
        console.error("Error highlighting text node:", highlightErr);
      }
      textNodes.push(safeTextNode);
    } catch (nodeErr) {
      console.error("Error processing text node:", nodeErr);
    }
  }
  if ("children" in node) {
    for (const child of node.children) {
      await findTextNodes(child, nodePath, depth + 1, textNodes);
    }
  }
}
async function setMultipleTextContents(params) {
  const { nodeId, text } = params || {};
  const commandId = params.commandId || generateCommandId();
  if (!nodeId || !text || !Array.isArray(text)) {
    const errorMsg = "Missing required parameters: nodeId and text array";
    sendProgressUpdate(
      commandId,
      "set_multiple_text_contents",
      "error",
      0,
      0,
      0,
      errorMsg,
      { error: errorMsg }
    );
    throw new Error(errorMsg);
  }
  console.log(
    `Starting text replacement for node: ${nodeId} with ${text.length} text replacements`
  );
  sendProgressUpdate(
    commandId,
    "set_multiple_text_contents",
    "started",
    0,
    text.length,
    0,
    `Starting text replacement for ${text.length} nodes`,
    { totalReplacements: text.length }
  );
  const results = [];
  let successCount = 0;
  let failureCount = 0;
  const CHUNK_SIZE = 5;
  const chunks = [];
  for (let i = 0; i < text.length; i += CHUNK_SIZE) {
    chunks.push(text.slice(i, i + CHUNK_SIZE));
  }
  console.log(`Split ${text.length} replacements into ${chunks.length} chunks`);
  sendProgressUpdate(
    commandId,
    "set_multiple_text_contents",
    "in_progress",
    5,
    // 5% progress for planning phase
    text.length,
    0,
    `Preparing to replace text in ${text.length} nodes using ${chunks.length} chunks`,
    {
      totalReplacements: text.length,
      chunks: chunks.length,
      chunkSize: CHUNK_SIZE
    }
  );
  for (let chunkIndex = 0; chunkIndex < chunks.length; chunkIndex++) {
    const chunk = chunks[chunkIndex];
    console.log(
      `Processing chunk ${chunkIndex + 1}/${chunks.length} with ${chunk.length} replacements`
    );
    sendProgressUpdate(
      commandId,
      "set_multiple_text_contents",
      "in_progress",
      Math.round(5 + chunkIndex / chunks.length * 90),
      // 5-95% for processing
      text.length,
      successCount + failureCount,
      `Processing text replacements chunk ${chunkIndex + 1}/${chunks.length}`,
      {
        currentChunk: chunkIndex + 1,
        totalChunks: chunks.length,
        successCount,
        failureCount
      }
    );
    const chunkPromises = chunk.map(async (replacement) => {
      if (!replacement.nodeId || replacement.text === void 0) {
        console.error(`Missing nodeId or text for replacement`);
        return {
          success: false,
          nodeId: replacement.nodeId || "unknown",
          error: "Missing nodeId or text in replacement entry"
        };
      }
      try {
        console.log(
          `Attempting to replace text in node: ${replacement.nodeId}`
        );
        const textNode = await figma.getNodeByIdAsync(replacement.nodeId);
        if (!textNode) {
          console.error(`Text node not found: ${replacement.nodeId}`);
          return {
            success: false,
            nodeId: replacement.nodeId,
            error: `Node not found: ${replacement.nodeId}`
          };
        }
        if (textNode.type !== "TEXT") {
          console.error(
            `Node is not a text node: ${replacement.nodeId} (type: ${textNode.type})`
          );
          return {
            success: false,
            nodeId: replacement.nodeId,
            error: `Node is not a text node: ${replacement.nodeId} (type: ${textNode.type})`
          };
        }
        const originalText = textNode.characters;
        console.log(`Original text: "${originalText}"`);
        console.log(`Will translate to: "${replacement.text}"`);
        let originalFills;
        try {
          originalFills = JSON.parse(JSON.stringify(textNode.fills));
          textNode.fills = [
            {
              type: "SOLID",
              color: { r: 1, g: 0.5, b: 0 },
              opacity: 0.3
            }
          ];
        } catch (highlightErr) {
          console.error(
            `Error highlighting text node: ${highlightErr.message}`
          );
        }
        await setTextContent({
          nodeId: replacement.nodeId,
          text: replacement.text
        });
        if (originalFills) {
          try {
            await delay(500);
            textNode.fills = originalFills;
          } catch (restoreErr) {
            console.error(`Error restoring fills: ${restoreErr.message}`);
          }
        }
        console.log(
          `Successfully replaced text in node: ${replacement.nodeId}`
        );
        return {
          success: true,
          nodeId: replacement.nodeId,
          originalText,
          translatedText: replacement.text
        };
      } catch (error) {
        console.error(
          `Error replacing text in node ${replacement.nodeId}: ${error.message}`
        );
        return {
          success: false,
          nodeId: replacement.nodeId,
          error: `Error applying replacement: ${error.message}`
        };
      }
    });
    const chunkResults = await Promise.all(chunkPromises);
    chunkResults.forEach((result) => {
      if (result.success) {
        successCount++;
      } else {
        failureCount++;
      }
      results.push(result);
    });
    sendProgressUpdate(
      commandId,
      "set_multiple_text_contents",
      "in_progress",
      Math.round(5 + (chunkIndex + 1) / chunks.length * 90),
      // 5-95% for processing
      text.length,
      successCount + failureCount,
      `Completed chunk ${chunkIndex + 1}/${chunks.length}. ${successCount} successful, ${failureCount} failed so far.`,
      {
        currentChunk: chunkIndex + 1,
        totalChunks: chunks.length,
        successCount,
        failureCount,
        chunkResults
      }
    );
    if (chunkIndex < chunks.length - 1) {
      console.log("Pausing between chunks to avoid overloading Figma...");
      await delay(1e3);
    }
  }
  console.log(
    `Replacement complete: ${successCount} successful, ${failureCount} failed`
  );
  sendProgressUpdate(
    commandId,
    "set_multiple_text_contents",
    "completed",
    100,
    text.length,
    successCount + failureCount,
    `Text replacement complete: ${successCount} successful, ${failureCount} failed`,
    {
      totalReplacements: text.length,
      replacementsApplied: successCount,
      replacementsFailed: failureCount,
      completedInChunks: chunks.length,
      results
    }
  );
  return {
    success: successCount > 0,
    nodeId,
    replacementsApplied: successCount,
    replacementsFailed: failureCount,
    totalReplacements: text.length,
    results,
    completedInChunks: chunks.length,
    commandId
  };
}
function generateCommandId() {
  return "cmd_" + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}
async function getAnnotations(params) {
  try {
    const { nodeId, includeCategories = true } = params;
    let categoriesMap = {};
    if (includeCategories) {
      const categories = await figma.annotations.getAnnotationCategoriesAsync();
      categoriesMap = categories.reduce((map, category) => {
        map[category.id] = {
          id: category.id,
          label: category.label,
          color: category.color,
          isPreset: category.isPreset
        };
        return map;
      }, {});
    }
    if (nodeId) {
      const node = await figma.getNodeByIdAsync(nodeId);
      if (!node) {
        throw new Error(`Node not found: ${nodeId}`);
      }
      if (!("annotations" in node)) {
        throw new Error(`Node type ${node.type} does not support annotations`);
      }
      const mergedAnnotations = [];
      const collect = async (n) => {
        if ("annotations" in n && n.annotations && n.annotations.length > 0) {
          for (const a of n.annotations) {
            mergedAnnotations.push({ nodeId: n.id, annotation: a });
          }
        }
        if ("children" in n) {
          for (const child of n.children) {
            await collect(child);
          }
        }
      };
      await collect(node);
      const result = {
        nodeId: node.id,
        name: node.name,
        annotations: mergedAnnotations
      };
      if (includeCategories) {
        result.categories = Object.values(categoriesMap);
      }
      return result;
    } else {
      const annotations = [];
      const processNode = async (node) => {
        if ("annotations" in node && node.annotations && node.annotations.length > 0) {
          annotations.push({
            nodeId: node.id,
            name: node.name,
            annotations: node.annotations
          });
        }
        if ("children" in node) {
          for (const child of node.children) {
            await processNode(child);
          }
        }
      };
      await processNode(figma.currentPage);
      const result = {
        annotatedNodes: annotations
      };
      if (includeCategories) {
        result.categories = Object.values(categoriesMap);
      }
      return result;
    }
  } catch (error) {
    console.error("Error in getAnnotations:", error);
    throw error;
  }
}
async function setAnnotation(params) {
  try {
    console.log("=== setAnnotation Debug Start ===");
    console.log("Input params:", JSON.stringify(params, null, 2));
    const { nodeId, annotationId, labelMarkdown, categoryId, properties } = params;
    if (!nodeId) {
      console.error("Validation failed: Missing nodeId");
      return { success: false, error: "Missing nodeId" };
    }
    if (!labelMarkdown) {
      console.error("Validation failed: Missing labelMarkdown");
      return { success: false, error: "Missing labelMarkdown" };
    }
    console.log("Attempting to get node:", nodeId);
    const node = await figma.getNodeByIdAsync(nodeId);
    console.log("Node lookup result:", {
      id: nodeId,
      found: !!node,
      type: node ? node.type : void 0,
      name: node ? node.name : void 0,
      hasAnnotations: node ? "annotations" in node : false
    });
    if (!node) {
      console.error("Node lookup failed:", nodeId);
      return { success: false, error: `Node not found: ${nodeId}` };
    }
    if (!("annotations" in node)) {
      console.error("Node annotation support check failed:", {
        nodeType: node.type,
        nodeId: node.id
      });
      return {
        success: false,
        error: `Node type ${node.type} does not support annotations`
      };
    }
    const newAnnotation = {
      labelMarkdown
    };
    if (categoryId) {
      console.log("Adding categoryId to annotation:", categoryId);
      newAnnotation.categoryId = categoryId;
    }
    if (properties && Array.isArray(properties) && properties.length > 0) {
      console.log(
        "Adding properties to annotation:",
        JSON.stringify(properties, null, 2)
      );
      newAnnotation.properties = properties;
    }
    console.log("Current node annotations:", node.annotations);
    console.log(
      "Setting new annotation:",
      JSON.stringify(newAnnotation, null, 2)
    );
    node.annotations = [newAnnotation];
    console.log("Updated node annotations:", node.annotations);
    console.log("=== setAnnotation Debug End ===");
    return {
      success: true,
      nodeId: node.id,
      name: node.name,
      annotations: node.annotations
    };
  } catch (error) {
    console.error("=== setAnnotation Error ===");
    console.error("Error details:", {
      message: error.message,
      stack: error.stack,
      params: JSON.stringify(params, null, 2)
    });
    return { success: false, error: error.message };
  }
}
async function scanNodesByTypes(params) {
  console.log(`Starting to scan nodes by types from node ID: ${params.nodeId}`);
  const { nodeId, types = [] } = params || {};
  if (!types || types.length === 0) {
    throw new Error("No types specified to search for");
  }
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node with ID ${nodeId} not found`);
  }
  const matchingNodes = [];
  const commandId = generateCommandId();
  sendProgressUpdate(
    commandId,
    "scan_nodes_by_types",
    "started",
    0,
    1,
    0,
    `Starting scan of node "${node.name || nodeId}" for types: ${types.join(
      ", "
    )}`,
    null
  );
  await findNodesByTypes(node, types, matchingNodes);
  sendProgressUpdate(
    commandId,
    "scan_nodes_by_types",
    "completed",
    100,
    matchingNodes.length,
    matchingNodes.length,
    `Scan complete. Found ${matchingNodes.length} matching nodes.`,
    { matchingNodes }
  );
  return {
    success: true,
    message: `Found ${matchingNodes.length} matching nodes.`,
    count: matchingNodes.length,
    matchingNodes,
    searchedTypes: types
  };
}
async function findNodesByTypes(node, types, matchingNodes = []) {
  if (node.visible === false) return;
  if (types.includes(node.type)) {
    matchingNodes.push({
      id: node.id,
      name: node.name || `Unnamed ${node.type}`,
      type: node.type,
      // Basic bounding box info
      bbox: {
        x: typeof node.x === "number" ? node.x : 0,
        y: typeof node.y === "number" ? node.y : 0,
        width: typeof node.width === "number" ? node.width : 0,
        height: typeof node.height === "number" ? node.height : 0
      }
    });
  }
  if ("children" in node) {
    for (const child of node.children) {
      await findNodesByTypes(child, types, matchingNodes);
    }
  }
}
async function setMultipleAnnotations(params) {
  console.log("=== setMultipleAnnotations Debug Start ===");
  console.log("Input params:", JSON.stringify(params, null, 2));
  const { nodeId, annotations } = params;
  if (!annotations || annotations.length === 0) {
    console.error("Validation failed: No annotations provided");
    return { success: false, error: "No annotations provided" };
  }
  console.log(
    `Processing ${annotations.length} annotations for node ${nodeId}`
  );
  const results = [];
  let successCount = 0;
  let failureCount = 0;
  for (let i = 0; i < annotations.length; i++) {
    const annotation = annotations[i];
    console.log(
      `
Processing annotation ${i + 1}/${annotations.length}:`,
      JSON.stringify(annotation, null, 2)
    );
    try {
      console.log("Calling setAnnotation with params:", {
        nodeId: annotation.nodeId,
        labelMarkdown: annotation.labelMarkdown,
        categoryId: annotation.categoryId,
        properties: annotation.properties
      });
      const result = await setAnnotation({
        nodeId: annotation.nodeId,
        labelMarkdown: annotation.labelMarkdown,
        categoryId: annotation.categoryId,
        properties: annotation.properties
      });
      console.log("setAnnotation result:", JSON.stringify(result, null, 2));
      if (result.success) {
        successCount++;
        results.push({ success: true, nodeId: annotation.nodeId });
        console.log(`\u2713 Annotation ${i + 1} applied successfully`);
      } else {
        failureCount++;
        results.push({
          success: false,
          nodeId: annotation.nodeId,
          error: result.error
        });
        console.error(`\u2717 Annotation ${i + 1} failed:`, result.error);
      }
    } catch (error) {
      failureCount++;
      const errorResult = {
        success: false,
        nodeId: annotation.nodeId,
        error: error.message
      };
      results.push(errorResult);
      console.error(`\u2717 Annotation ${i + 1} failed with error:`, error);
      console.error("Error details:", {
        message: error.message,
        stack: error.stack
      });
    }
  }
  const summary = {
    success: successCount > 0,
    annotationsApplied: successCount,
    annotationsFailed: failureCount,
    totalAnnotations: annotations.length,
    results
  };
  console.log("\n=== setMultipleAnnotations Summary ===");
  console.log(JSON.stringify(summary, null, 2));
  console.log("=== setMultipleAnnotations Debug End ===");
  return summary;
}
async function deleteMultipleNodes(params) {
  const { nodeIds } = params || {};
  const commandId = generateCommandId();
  if (!nodeIds || !Array.isArray(nodeIds) || nodeIds.length === 0) {
    const errorMsg = "Missing or invalid nodeIds parameter";
    sendProgressUpdate(
      commandId,
      "delete_multiple_nodes",
      "error",
      0,
      0,
      0,
      errorMsg,
      { error: errorMsg }
    );
    throw new Error(errorMsg);
  }
  console.log(`Starting deletion of ${nodeIds.length} nodes`);
  sendProgressUpdate(
    commandId,
    "delete_multiple_nodes",
    "started",
    0,
    nodeIds.length,
    0,
    `Starting deletion of ${nodeIds.length} nodes`,
    { totalNodes: nodeIds.length }
  );
  const results = [];
  let successCount = 0;
  let failureCount = 0;
  const CHUNK_SIZE = 5;
  const chunks = [];
  for (let i = 0; i < nodeIds.length; i += CHUNK_SIZE) {
    chunks.push(nodeIds.slice(i, i + CHUNK_SIZE));
  }
  console.log(`Split ${nodeIds.length} deletions into ${chunks.length} chunks`);
  sendProgressUpdate(
    commandId,
    "delete_multiple_nodes",
    "in_progress",
    5,
    nodeIds.length,
    0,
    `Preparing to delete ${nodeIds.length} nodes using ${chunks.length} chunks`,
    {
      totalNodes: nodeIds.length,
      chunks: chunks.length,
      chunkSize: CHUNK_SIZE
    }
  );
  for (let chunkIndex = 0; chunkIndex < chunks.length; chunkIndex++) {
    const chunk = chunks[chunkIndex];
    console.log(
      `Processing chunk ${chunkIndex + 1}/${chunks.length} with ${chunk.length} nodes`
    );
    sendProgressUpdate(
      commandId,
      "delete_multiple_nodes",
      "in_progress",
      Math.round(5 + chunkIndex / chunks.length * 90),
      nodeIds.length,
      successCount + failureCount,
      `Processing deletion chunk ${chunkIndex + 1}/${chunks.length}`,
      {
        currentChunk: chunkIndex + 1,
        totalChunks: chunks.length,
        successCount,
        failureCount
      }
    );
    const chunkPromises = chunk.map(async (nodeId) => {
      try {
        const node = await figma.getNodeByIdAsync(nodeId);
        if (!node) {
          console.error(`Node not found: ${nodeId}`);
          return {
            success: false,
            nodeId,
            error: `Node not found: ${nodeId}`
          };
        }
        const nodeInfo = {
          id: node.id,
          name: node.name,
          type: node.type
        };
        node.remove();
        console.log(`Successfully deleted node: ${nodeId}`);
        return {
          success: true,
          nodeId,
          nodeInfo
        };
      } catch (error) {
        console.error(`Error deleting node ${nodeId}: ${error.message}`);
        return {
          success: false,
          nodeId,
          error: error.message
        };
      }
    });
    const chunkResults = await Promise.all(chunkPromises);
    chunkResults.forEach((result) => {
      if (result.success) {
        successCount++;
      } else {
        failureCount++;
      }
      results.push(result);
    });
    sendProgressUpdate(
      commandId,
      "delete_multiple_nodes",
      "in_progress",
      Math.round(5 + (chunkIndex + 1) / chunks.length * 90),
      nodeIds.length,
      successCount + failureCount,
      `Completed chunk ${chunkIndex + 1}/${chunks.length}. ${successCount} successful, ${failureCount} failed so far.`,
      {
        currentChunk: chunkIndex + 1,
        totalChunks: chunks.length,
        successCount,
        failureCount,
        chunkResults
      }
    );
    if (chunkIndex < chunks.length - 1) {
      console.log("Pausing between chunks...");
      await delay(1e3);
    }
  }
  console.log(
    `Deletion complete: ${successCount} successful, ${failureCount} failed`
  );
  sendProgressUpdate(
    commandId,
    "delete_multiple_nodes",
    "completed",
    100,
    nodeIds.length,
    successCount + failureCount,
    `Node deletion complete: ${successCount} successful, ${failureCount} failed`,
    {
      totalNodes: nodeIds.length,
      nodesDeleted: successCount,
      nodesFailed: failureCount,
      completedInChunks: chunks.length,
      results
    }
  );
  return {
    success: successCount > 0,
    nodesDeleted: successCount,
    nodesFailed: failureCount,
    totalNodes: nodeIds.length,
    results,
    completedInChunks: chunks.length,
    commandId
  };
}
async function getInstanceOverrides(instanceNode = null) {
  console.log("=== getInstanceOverrides called ===");
  let sourceInstance = null;
  if (instanceNode) {
    console.log("Using provided instance node");
    if (instanceNode.type !== "INSTANCE") {
      console.error("Provided node is not an instance");
      figma.notify("Provided node is not a component instance");
      return { success: false, message: "Provided node is not a component instance" };
    }
    sourceInstance = instanceNode;
  } else {
    console.log("No node provided, using current selection");
    const selection = figma.currentPage.selection;
    if (selection.length === 0) {
      console.log("No nodes selected");
      figma.notify("Please select at least one instance");
      return { success: false, message: "No nodes selected" };
    }
    const instances = selection.filter((node) => node.type === "INSTANCE");
    if (instances.length === 0) {
      console.log("No instances found in selection");
      figma.notify("Please select at least one component instance");
      return { success: false, message: "No instances found in selection" };
    }
    sourceInstance = instances[0];
  }
  try {
    console.log(`Getting instance information:`);
    console.log(sourceInstance);
    const overrides = sourceInstance.overrides || [];
    console.log(`  Raw Overrides:`, overrides);
    const mainComponent = await sourceInstance.getMainComponentAsync();
    if (!mainComponent) {
      console.error("Failed to get main component");
      figma.notify("Failed to get main component");
      return { success: false, message: "Failed to get main component" };
    }
    const returnData = {
      success: true,
      message: `Got component information from "${sourceInstance.name}" for overrides.length: ${overrides.length}`,
      sourceInstanceId: sourceInstance.id,
      mainComponentId: mainComponent.id,
      overridesCount: overrides.length
    };
    console.log("Data to return to MCP server:", returnData);
    figma.notify(`Got component information from "${sourceInstance.name}"`);
    return returnData;
  } catch (error) {
    console.error("Error in getInstanceOverrides:", error);
    figma.notify(`Error: ${error.message}`);
    return {
      success: false,
      message: `Error: ${error.message}`
    };
  }
}
async function getValidTargetInstances(targetNodeIds) {
  let targetInstances = [];
  if (Array.isArray(targetNodeIds)) {
    if (targetNodeIds.length === 0) {
      return { success: false, message: "No instances provided" };
    }
    for (const targetNodeId of targetNodeIds) {
      const targetNode = await figma.getNodeByIdAsync(targetNodeId);
      if (targetNode && targetNode.type === "INSTANCE") {
        targetInstances.push(targetNode);
      }
    }
    if (targetInstances.length === 0) {
      return { success: false, message: "No valid instances provided" };
    }
  } else {
    return { success: false, message: "Invalid target node IDs provided" };
  }
  return { success: true, message: "Valid target instances provided", targetInstances };
}
async function getSourceInstanceData(sourceInstanceId) {
  if (!sourceInstanceId) {
    return { success: false, message: "Missing source instance ID" };
  }
  const sourceInstance = await figma.getNodeByIdAsync(sourceInstanceId);
  if (!sourceInstance) {
    return {
      success: false,
      message: "Source instance not found. The original instance may have been deleted."
    };
  }
  if (sourceInstance.type !== "INSTANCE") {
    return {
      success: false,
      message: "Source node is not a component instance."
    };
  }
  const mainComponent = await sourceInstance.getMainComponentAsync();
  if (!mainComponent) {
    return {
      success: false,
      message: "Failed to get main component from source instance."
    };
  }
  return {
    success: true,
    sourceInstance,
    mainComponent,
    overrides: sourceInstance.overrides || []
  };
}
async function setInstanceOverrides(targetInstances, sourceResult) {
  try {
    const { sourceInstance, mainComponent, overrides } = sourceResult;
    console.log(`Processing ${targetInstances.length} instances with ${overrides.length} overrides`);
    console.log(`Source instance: ${sourceInstance.id}, Main component: ${mainComponent.id}`);
    console.log(`Overrides:`, overrides);
    const results = [];
    let totalAppliedCount = 0;
    for (const targetInstance of targetInstances) {
      try {
        try {
          targetInstance.swapComponent(mainComponent);
          console.log(`Swapped component for instance "${targetInstance.name}"`);
        } catch (error) {
          console.error(`Error swapping component for instance "${targetInstance.name}":`, error);
          results.push({
            success: false,
            instanceId: targetInstance.id,
            instanceName: targetInstance.name,
            message: `Error: ${error.message}`
          });
        }
        let appliedCount = 0;
        const sourceProperties = {};
        for (const key in sourceInstance.componentProperties) {
          const property = sourceInstance.componentProperties[key];
          if (property.type !== "VARIANT") sourceProperties[key] = property.value;
        }
        if (Object.keys(sourceProperties).length > 0) {
          try {
            targetInstance.setProperties(sourceProperties);
            appliedCount++;
          } catch (error) {
            console.error(`Error copying component properties to "${targetInstance.name}":`, error);
          }
        }
        for (const override of overrides) {
          if (!override.id || !override.overriddenFields || override.overriddenFields.length === 0) {
            continue;
          }
          const overrideNodeId = override.id.replace(sourceInstance.id, targetInstance.id);
          const overrideNode = await figma.getNodeByIdAsync(overrideNodeId);
          if (!overrideNode) {
            console.log(`Override node not found: ${overrideNodeId}`);
            continue;
          }
          const sourceNode = await figma.getNodeByIdAsync(override.id);
          if (!sourceNode) {
            console.log(`Source node not found: ${override.id}`);
            continue;
          }
          let fieldApplied = false;
          for (const field of override.overriddenFields) {
            try {
              if (field === "componentProperties") {
                if (sourceNode.componentProperties && overrideNode.componentProperties) {
                  const properties = {};
                  for (const key in sourceNode.componentProperties) {
                    if (sourceNode.componentProperties[key].type === "INSTANCE_SWAP") {
                      properties[key] = sourceNode.componentProperties[key].value;
                    } else {
                      properties[key] = sourceNode.componentProperties[key].value;
                    }
                  }
                  overrideNode.setProperties(properties);
                  fieldApplied = true;
                }
              } else if (field === "characters" && overrideNode.type === "TEXT") {
                await figma.loadFontAsync(overrideNode.fontName);
                overrideNode.characters = sourceNode.characters;
                fieldApplied = true;
              } else if (field in overrideNode) {
                overrideNode[field] = sourceNode[field];
                fieldApplied = true;
              }
            } catch (fieldError) {
              console.error(`Error applying field ${field}:`, fieldError);
            }
          }
          if (fieldApplied) {
            appliedCount++;
          }
        }
        if (appliedCount > 0) {
          totalAppliedCount += appliedCount;
          results.push({
            success: true,
            instanceId: targetInstance.id,
            instanceName: targetInstance.name,
            appliedCount
          });
          console.log(`Applied ${appliedCount} overrides to "${targetInstance.name}"`);
        } else {
          results.push({
            success: false,
            instanceId: targetInstance.id,
            instanceName: targetInstance.name,
            message: "No overrides were applied"
          });
        }
      } catch (instanceError) {
        console.error(`Error processing instance "${targetInstance.name}":`, instanceError);
        results.push({
          success: false,
          instanceId: targetInstance.id,
          instanceName: targetInstance.name,
          message: `Error: ${instanceError.message}`
        });
      }
    }
    if (totalAppliedCount > 0) {
      const instanceCount = results.filter((r) => r.success).length;
      const message = `Applied ${totalAppliedCount} overrides to ${instanceCount} instances`;
      figma.notify(message);
      return {
        success: true,
        message,
        totalCount: totalAppliedCount,
        results
      };
    } else {
      const message = "No overrides applied to any instance";
      figma.notify(message);
      return { success: false, message, results };
    }
  } catch (error) {
    console.error("Error in setInstanceOverrides:", error);
    const message = `Error: ${error.message}`;
    figma.notify(message);
    return { success: false, message };
  }
}
async function setLayoutMode(params) {
  const { nodeId, layoutMode = "NONE", layoutWrap = "NO_WRAP" } = params || {};
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node with ID ${nodeId} not found`);
  }
  if (node.type !== "FRAME" && node.type !== "COMPONENT" && node.type !== "COMPONENT_SET" && node.type !== "INSTANCE") {
    throw new Error(`Node type ${node.type} does not support layoutMode`);
  }
  node.layoutMode = layoutMode;
  if (layoutMode !== "NONE") {
    node.layoutWrap = layoutWrap;
  }
  return {
    id: node.id,
    name: node.name,
    layoutMode: node.layoutMode,
    layoutWrap: node.layoutWrap
  };
}
async function setPadding(params) {
  const { nodeId, paddingTop, paddingRight, paddingBottom, paddingLeft } = params || {};
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node with ID ${nodeId} not found`);
  }
  if (node.type !== "FRAME" && node.type !== "COMPONENT" && node.type !== "COMPONENT_SET" && node.type !== "INSTANCE") {
    throw new Error(`Node type ${node.type} does not support padding`);
  }
  if (node.layoutMode === "NONE") {
    throw new Error(
      "Padding can only be set on auto-layout frames (layoutMode must not be NONE)"
    );
  }
  if (paddingTop !== void 0) node.paddingTop = paddingTop;
  if (paddingRight !== void 0) node.paddingRight = paddingRight;
  if (paddingBottom !== void 0) node.paddingBottom = paddingBottom;
  if (paddingLeft !== void 0) node.paddingLeft = paddingLeft;
  return {
    id: node.id,
    name: node.name,
    paddingTop: node.paddingTop,
    paddingRight: node.paddingRight,
    paddingBottom: node.paddingBottom,
    paddingLeft: node.paddingLeft
  };
}
async function setAxisAlign(params) {
  const { nodeId, primaryAxisAlignItems, counterAxisAlignItems } = params || {};
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node with ID ${nodeId} not found`);
  }
  if (node.type !== "FRAME" && node.type !== "COMPONENT" && node.type !== "COMPONENT_SET" && node.type !== "INSTANCE") {
    throw new Error(`Node type ${node.type} does not support axis alignment`);
  }
  if (node.layoutMode === "NONE") {
    throw new Error(
      "Axis alignment can only be set on auto-layout frames (layoutMode must not be NONE)"
    );
  }
  if (primaryAxisAlignItems !== void 0) {
    if (!["MIN", "MAX", "CENTER", "SPACE_BETWEEN"].includes(primaryAxisAlignItems)) {
      throw new Error(
        "Invalid primaryAxisAlignItems value. Must be one of: MIN, MAX, CENTER, SPACE_BETWEEN"
      );
    }
    node.primaryAxisAlignItems = primaryAxisAlignItems;
  }
  if (counterAxisAlignItems !== void 0) {
    if (!["MIN", "MAX", "CENTER", "BASELINE"].includes(counterAxisAlignItems)) {
      throw new Error(
        "Invalid counterAxisAlignItems value. Must be one of: MIN, MAX, CENTER, BASELINE"
      );
    }
    if (counterAxisAlignItems === "BASELINE" && node.layoutMode !== "HORIZONTAL") {
      throw new Error(
        "BASELINE alignment is only valid for horizontal auto-layout frames"
      );
    }
    node.counterAxisAlignItems = counterAxisAlignItems;
  }
  return {
    id: node.id,
    name: node.name,
    primaryAxisAlignItems: node.primaryAxisAlignItems,
    counterAxisAlignItems: node.counterAxisAlignItems,
    layoutMode: node.layoutMode
  };
}
async function setLayoutSizing(params) {
  const { nodeId, layoutSizingHorizontal, layoutSizingVertical } = params || {};
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node with ID ${nodeId} not found`);
  }
  if (node.type !== "FRAME" && node.type !== "COMPONENT" && node.type !== "COMPONENT_SET" && node.type !== "INSTANCE") {
    throw new Error(`Node type ${node.type} does not support layout sizing`);
  }
  if (node.layoutMode === "NONE") {
    throw new Error(
      "Layout sizing can only be set on auto-layout frames (layoutMode must not be NONE)"
    );
  }
  if (layoutSizingHorizontal !== void 0) {
    if (!["FIXED", "HUG", "FILL"].includes(layoutSizingHorizontal)) {
      throw new Error(
        "Invalid layoutSizingHorizontal value. Must be one of: FIXED, HUG, FILL"
      );
    }
    if (layoutSizingHorizontal === "HUG" && !["FRAME", "TEXT"].includes(node.type)) {
      throw new Error(
        "HUG sizing is only valid on auto-layout frames and text nodes"
      );
    }
    if (layoutSizingHorizontal === "FILL" && (!node.parent || node.parent.layoutMode === "NONE")) {
      throw new Error("FILL sizing is only valid on auto-layout children");
    }
    node.layoutSizingHorizontal = layoutSizingHorizontal;
  }
  if (layoutSizingVertical !== void 0) {
    if (!["FIXED", "HUG", "FILL"].includes(layoutSizingVertical)) {
      throw new Error(
        "Invalid layoutSizingVertical value. Must be one of: FIXED, HUG, FILL"
      );
    }
    if (layoutSizingVertical === "HUG" && !["FRAME", "TEXT"].includes(node.type)) {
      throw new Error(
        "HUG sizing is only valid on auto-layout frames and text nodes"
      );
    }
    if (layoutSizingVertical === "FILL" && (!node.parent || node.parent.layoutMode === "NONE")) {
      throw new Error("FILL sizing is only valid on auto-layout children");
    }
    node.layoutSizingVertical = layoutSizingVertical;
  }
  return {
    id: node.id,
    name: node.name,
    layoutSizingHorizontal: node.layoutSizingHorizontal,
    layoutSizingVertical: node.layoutSizingVertical,
    layoutMode: node.layoutMode
  };
}
async function setItemSpacing(params) {
  const { nodeId, itemSpacing, counterAxisSpacing } = params || {};
  if (itemSpacing === void 0 && counterAxisSpacing === void 0) {
    throw new Error("At least one of itemSpacing or counterAxisSpacing must be provided");
  }
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) {
    throw new Error(`Node with ID ${nodeId} not found`);
  }
  if (node.type !== "FRAME" && node.type !== "COMPONENT" && node.type !== "COMPONENT_SET" && node.type !== "INSTANCE") {
    throw new Error(`Node type ${node.type} does not support item spacing`);
  }
  if (node.layoutMode === "NONE") {
    throw new Error(
      "Item spacing can only be set on auto-layout frames (layoutMode must not be NONE)"
    );
  }
  if (itemSpacing !== void 0) {
    if (typeof itemSpacing !== "number") {
      throw new Error("Item spacing must be a number");
    }
    node.itemSpacing = itemSpacing;
  }
  if (counterAxisSpacing !== void 0) {
    if (typeof counterAxisSpacing !== "number") {
      throw new Error("Counter axis spacing must be a number");
    }
    if (node.layoutWrap !== "WRAP") {
      throw new Error(
        "Counter axis spacing can only be set on frames with layoutWrap set to WRAP"
      );
    }
    node.counterAxisSpacing = counterAxisSpacing;
  }
  return {
    id: node.id,
    name: node.name,
    itemSpacing: node.itemSpacing || void 0,
    counterAxisSpacing: node.counterAxisSpacing || void 0,
    layoutMode: node.layoutMode,
    layoutWrap: node.layoutWrap
  };
}
async function setDefaultConnector(params) {
  const { connectorId } = params || {};
  if (connectorId) {
    const node = await figma.getNodeByIdAsync(connectorId);
    if (!node) {
      throw new Error(`Connector node not found with ID: ${connectorId}`);
    }
    if (node.type !== "CONNECTOR") {
      throw new Error(`Node is not a connector: ${connectorId}`);
    }
    await figma.clientStorage.setAsync("defaultConnectorId", connectorId);
    return {
      success: true,
      message: `Default connector set to: ${connectorId}`,
      connectorId
    };
  } else {
    try {
      const existingConnectorId = await figma.clientStorage.getAsync("defaultConnectorId");
      if (existingConnectorId) {
        try {
          const existingConnector = await figma.getNodeByIdAsync(existingConnectorId);
          if (existingConnector && existingConnector.type === "CONNECTOR") {
            return {
              success: true,
              message: `Default connector is already set to: ${existingConnectorId}`,
              connectorId: existingConnectorId,
              exists: true
            };
          } else {
            console.log(`Stored connector ID ${existingConnectorId} is no longer valid, finding a new connector...`);
          }
        } catch (error) {
          console.log(`Error finding stored connector: ${error.message}. Will try to set a new one.`);
        }
      }
    } catch (error) {
      console.log(`Error checking for existing connector: ${error.message}`);
    }
    try {
      const currentPageConnectors = figma.currentPage.findAllWithCriteria({ types: ["CONNECTOR"] });
      if (currentPageConnectors && currentPageConnectors.length > 0) {
        const foundConnector = currentPageConnectors[0];
        const autoFoundId = foundConnector.id;
        await figma.clientStorage.setAsync("defaultConnectorId", autoFoundId);
        return {
          success: true,
          message: `Automatically found and set default connector to: ${autoFoundId}`,
          connectorId: autoFoundId,
          autoSelected: true
        };
      } else {
        throw new Error("No connector found in the current page. Please create a connector in Figma first or specify a connector ID.");
      }
    } catch (error) {
      throw new Error(`Failed to find a connector: ${error.message}`);
    }
  }
}
async function createCursorNode(targetNodeId) {
  const svgString = `<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 8V35.2419L22 28.4315L27 39.7823C27 39.7823 28.3526 40.2722 29 39.7823C29.6474 39.2924 30.2913 38.3057 30 37.5121C28.6247 33.7654 25 26.1613 25 26.1613H32L16 8Z" fill="#202125" />
  </svg>`;
  try {
    const targetNode = await figma.getNodeByIdAsync(targetNodeId);
    if (!targetNode) throw new Error("Target node not found");
    let parentNodeId = targetNodeId.includes(";") ? targetNodeId.split(";")[0] : targetNodeId;
    if (!parentNodeId) throw new Error("Could not determine parent node ID");
    let parentNode = await figma.getNodeByIdAsync(parentNodeId);
    if (!parentNode) throw new Error("Parent node not found");
    if (parentNode.type === "INSTANCE" || parentNode.type === "COMPONENT" || parentNode.type === "COMPONENT_SET") {
      parentNode = parentNode.parent;
      if (!parentNode) throw new Error("Parent node not found");
    }
    const importedNode = await figma.createNodeFromSvg(svgString);
    if (!importedNode || !importedNode.id) {
      throw new Error("Failed to create imported cursor node");
    }
    importedNode.name = "TTF_Connector / Mouse Cursor";
    importedNode.resize(48, 48);
    const cursorNode = importedNode.findOne((node) => node.type === "VECTOR");
    if (cursorNode) {
      cursorNode.fills = [{
        type: "SOLID",
        color: { r: 0, g: 0, b: 0 },
        opacity: 1
      }];
      cursorNode.strokes = [{
        type: "SOLID",
        color: { r: 1, g: 1, b: 1 },
        opacity: 1
      }];
      cursorNode.strokeWeight = 2;
      cursorNode.strokeAlign = "OUTSIDE";
      cursorNode.effects = [{
        type: "DROP_SHADOW",
        color: { r: 0, g: 0, b: 0, a: 0.3 },
        offset: { x: 1, y: 1 },
        radius: 2,
        spread: 0,
        visible: true,
        blendMode: "NORMAL"
      }];
    }
    parentNode.appendChild(importedNode);
    if ("layoutMode" in parentNode && parentNode.layoutMode !== "NONE") {
      importedNode.layoutPositioning = "ABSOLUTE";
    }
    if (targetNode.absoluteBoundingBox && parentNode.absoluteBoundingBox) {
      console.log("targetNode.absoluteBoundingBox", targetNode.absoluteBoundingBox);
      console.log("parentNode.absoluteBoundingBox", parentNode.absoluteBoundingBox);
      importedNode.x = targetNode.absoluteBoundingBox.x - parentNode.absoluteBoundingBox.x + targetNode.absoluteBoundingBox.width / 2 - 48 / 2;
      importedNode.y = targetNode.absoluteBoundingBox.y - parentNode.absoluteBoundingBox.y + targetNode.absoluteBoundingBox.height / 2 - 48 / 2;
    } else if ("x" in targetNode && "y" in targetNode && "width" in targetNode && "height" in targetNode) {
      console.log("targetNode.x/y/width/height", targetNode.x, targetNode.y, targetNode.width, targetNode.height);
      importedNode.x = targetNode.x + targetNode.width / 2 - 48 / 2;
      importedNode.y = targetNode.y + targetNode.height / 2 - 48 / 2;
    } else {
      if ("x" in targetNode && "y" in targetNode) {
        console.log("Fallback to targetNode x/y");
        importedNode.x = targetNode.x;
        importedNode.y = targetNode.y;
      } else {
        console.log("Fallback to (0,0)");
        importedNode.x = 0;
        importedNode.y = 0;
      }
    }
    console.log("importedNode", importedNode);
    return { id: importedNode.id, node: importedNode };
  } catch (error) {
    console.error("Error creating cursor from SVG:", error);
    return { id: null, node: null, error: error.message };
  }
}
async function createConnections(params) {
  if (!params || !params.connections || !Array.isArray(params.connections)) {
    throw new Error("Missing or invalid connections parameter");
  }
  const { connections } = params;
  const commandId = generateCommandId();
  sendProgressUpdate(
    commandId,
    "create_connections",
    "started",
    0,
    connections.length,
    0,
    `Starting to create ${connections.length} connections`
  );
  const defaultConnectorId = await figma.clientStorage.getAsync("defaultConnectorId");
  if (!defaultConnectorId) {
    throw new Error('No default connector set. Please try one of the following options to create connections:\n1. Create a connector in FigJam and copy/paste it to your current page, then run the "set_default_connector" command.\n2. Select an existing connector on the current page, then run the "set_default_connector" command.');
  }
  const defaultConnector = await figma.getNodeByIdAsync(defaultConnectorId);
  if (!defaultConnector) {
    throw new Error(`Default connector not found with ID: ${defaultConnectorId}`);
  }
  if (defaultConnector.type !== "CONNECTOR") {
    throw new Error(`Node is not a connector: ${defaultConnectorId}`);
  }
  const results = [];
  let processedCount = 0;
  const totalCount = connections.length;
  let fontLoaded = false;
  for (let i = 0; i < connections.length; i++) {
    try {
      const { startNodeId: originalStartId, endNodeId: originalEndId, text } = connections[i];
      let startId = originalStartId;
      let endId = originalEndId;
      if (startId.includes(";")) {
        console.log(`Nested start node detected: ${startId}. Creating cursor node.`);
        const cursorResult = await createCursorNode(startId);
        if (!cursorResult || !cursorResult.id) {
          throw new Error(`Failed to create cursor node for nested start node: ${startId}`);
        }
        startId = cursorResult.id;
      }
      const startNode = await figma.getNodeByIdAsync(startId);
      if (!startNode) throw new Error(`Start node not found with ID: ${startId}`);
      if (endId.includes(";")) {
        console.log(`Nested end node detected: ${endId}. Creating cursor node.`);
        const cursorResult = await createCursorNode(endId);
        if (!cursorResult || !cursorResult.id) {
          throw new Error(`Failed to create cursor node for nested end node: ${endId}`);
        }
        endId = cursorResult.id;
      }
      const endNode = await figma.getNodeByIdAsync(endId);
      if (!endNode) throw new Error(`End node not found with ID: ${endId}`);
      const clonedConnector = defaultConnector.clone();
      clonedConnector.name = `TTF_Connector/${startNode.id}/${endNode.id}`;
      clonedConnector.connectorStart = {
        endpointNodeId: startId,
        magnet: "AUTO"
      };
      clonedConnector.connectorEnd = {
        endpointNodeId: endId,
        magnet: "AUTO"
      };
      if (text) {
        try {
          try {
            if (defaultConnector.text && defaultConnector.text.fontName) {
              const fontName = defaultConnector.text.fontName;
              await figma.loadFontAsync(fontName);
              clonedConnector.text.fontName = fontName;
            } else {
              await figma.loadFontAsync({ family: "Inter", style: "Regular" });
            }
          } catch (fontError) {
            try {
              await figma.loadFontAsync({ family: "Inter", style: "Medium" });
            } catch (mediumFontError) {
              try {
                await figma.loadFontAsync({ family: "System", style: "Regular" });
              } catch (systemFontError) {
                throw new Error(`Failed to load any font: ${fontError.message}`);
              }
            }
          }
          clonedConnector.text.characters = text;
        } catch (textError) {
          console.error("Error setting text:", textError);
          results.push({
            id: clonedConnector.id,
            startNodeId,
            endNodeId,
            text: "",
            textError: textError.message
          });
          continue;
        }
      }
      results.push({
        id: clonedConnector.id,
        originalStartNodeId: originalStartId,
        originalEndNodeId: originalEndId,
        usedStartNodeId: startId,
        // ID actually used for connection
        usedEndNodeId: endId,
        // ID actually used for connection
        text: text || ""
      });
      processedCount++;
      sendProgressUpdate(
        commandId,
        "create_connections",
        "in_progress",
        processedCount / totalCount,
        totalCount,
        processedCount,
        `Created connection ${processedCount}/${totalCount}`
      );
    } catch (error) {
      console.error("Error creating connection", error);
      processedCount++;
      sendProgressUpdate(
        commandId,
        "create_connections",
        "in_progress",
        processedCount / totalCount,
        totalCount,
        processedCount,
        `Error creating connection: ${error.message}`
      );
      results.push({
        error: error.message,
        connectionInfo: connections[i]
      });
    }
  }
  sendProgressUpdate(
    commandId,
    "create_connections",
    "completed",
    1,
    totalCount,
    totalCount,
    `Completed creating ${results.length} connections`
  );
  return {
    success: true,
    count: results.length,
    connections: results
  };
}
async function setFocus(params) {
  if (!params || !params.nodeId) {
    throw new Error("Missing nodeId parameter");
  }
  const node = await figma.getNodeByIdAsync(params.nodeId);
  if (!node) {
    throw new Error(`Node with ID ${params.nodeId} not found`);
  }
  figma.currentPage.selection = [node];
  figma.viewport.scrollAndZoomIntoView([node]);
  return {
    success: true,
    name: node.name,
    id: node.id,
    message: `Focused on node "${node.name}"`
  };
}
async function setSelections(params) {
  if (!params || !params.nodeIds || !Array.isArray(params.nodeIds)) {
    throw new Error("Missing or invalid nodeIds parameter");
  }
  if (params.nodeIds.length === 0) {
    throw new Error("nodeIds array cannot be empty");
  }
  const nodes = [];
  const notFoundIds = [];
  for (const nodeId of params.nodeIds) {
    const node = await figma.getNodeByIdAsync(nodeId);
    if (node) {
      nodes.push(node);
    } else {
      notFoundIds.push(nodeId);
    }
  }
  if (nodes.length === 0) {
    throw new Error(`No valid nodes found for the provided IDs: ${params.nodeIds.join(", ")}`);
  }
  figma.currentPage.selection = nodes;
  figma.viewport.scrollAndZoomIntoView(nodes);
  const selectedNodes = nodes.map((node) => ({
    name: node.name,
    id: node.id
  }));
  return {
    success: true,
    count: nodes.length,
    selectedNodes,
    notFoundIds,
    message: `Selected ${nodes.length} nodes${notFoundIds.length > 0 ? ` (${notFoundIds.length} not found)` : ""}`
  };
}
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
  claim_nodes: claimNodes
};
async function createEllipse(params) {
  var _a, _b, _c;
  const ellipse = figma.createEllipse();
  await placeNewNode(ellipse, params, "Ellipse");
  if (params.arcData) {
    ellipse.arcData = {
      startingAngle: (_a = params.arcData.startingAngle) != null ? _a : 0,
      endingAngle: (_b = params.arcData.endingAngle) != null ? _b : 2 * Math.PI,
      innerRadius: (_c = params.arcData.innerRadius) != null ? _c : 0
    };
  }
  return summarizeNode(ellipse);
}
async function createPolygon(params) {
  const polygon = figma.createPolygon();
  if (params.pointCount !== void 0) polygon.pointCount = params.pointCount;
  await placeNewNode(polygon, params, "Polygon");
  return summarizeNode(polygon);
}
async function createStar(params) {
  const star = figma.createStar();
  if (params.pointCount !== void 0) star.pointCount = params.pointCount;
  if (params.innerRadius !== void 0) star.innerRadius = params.innerRadius;
  await placeNewNode(star, params, "Star");
  return summarizeNode(star);
}
async function createLine(params) {
  const { length = 100, rotation = 0, strokeColor, strokeWeight = 1 } = params;
  const line = figma.createLine();
  line.resize(length, 0);
  line.strokes = [solidPaint(strokeColor != null ? strokeColor : "#000000")];
  line.strokeWeight = strokeWeight;
  await placeNewNode(line, __spreadProps(__spreadValues({}, params), { width: void 0, height: void 0 }), "Line");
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
  await placeNewNode(frame, __spreadProps(__spreadValues({}, params), { width: void 0, height: void 0 }), "SVG");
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
    EXCLUDE: figma.exclude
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
  if (index !== void 0) targetIndex = index;
  else if (position === "front") targetIndex = lastIndex;
  else if (position === "back") targetIndex = 0;
  else if (position === "forward") targetIndex = Math.min(currentIndex + 1, lastIndex);
  else if (position === "backward") targetIndex = Math.max(currentIndex - 1, 0);
  else throw new Error("Provide position (front, back, forward, backward) or index");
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
  "y"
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
  var _a, _b;
  const node = await getNodeOrThrow(params.nodeId);
  if (!("constraints" in node)) throw new Error(`${node.type} does not support constraints`);
  node.constraints = {
    horizontal: (_a = params.horizontal) != null ? _a : node.constraints.horizontal,
    vertical: (_b = params.vertical) != null ? _b : node.constraints.vertical
  };
  return { id: node.id, name: node.name, constraints: node.constraints };
}
async function getPages() {
  return {
    currentPageId: figma.currentPage.id,
    pages: figma.root.children.map((page) => ({ id: page.id, name: page.name }))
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
    "strokeLeftWeight"
  ];
  const applied = {};
  const failed = {};
  for (const key of keys) {
    if (params[key] === void 0) continue;
    try {
      node[key] = params[key];
      applied[key] = node[key];
    } catch (error) {
      failed[key] = error.message;
    }
  }
  if (params.strokeColor !== void 0) {
    node.strokes = [solidPaint(params.strokeColor)];
    applied.strokeColor = params.strokeColor;
  }
  return { id: node.id, name: node.name, applied, failed };
}
async function setTextProperties(params) {
  var _a, _b;
  const node = await getNodeOrThrow(params.nodeId);
  if (node.type !== "TEXT") throw new Error(`Node ${node.id} is a ${node.type}, not TEXT`);
  const hasRange = params.start !== void 0 || params.end !== void 0;
  const start = (_a = params.start) != null ? _a : 0;
  const end = (_b = params.end) != null ? _b : node.characters.length;
  if (hasRange && !(start < end && end <= node.characters.length)) {
    throw new Error(`Invalid range ${start}-${end}: need start < end <= ${node.characters.length}`);
  }
  await loadFontsOfTextNode(node);
  const fontName = await resolveFontName(node, params, hasRange ? start : void 0);
  if (fontName) await figma.loadFontAsync(fontName);
  const rangeSetters = {
    fontName: (value) => node.setRangeFontName(start, end, value),
    fontSize: (value) => node.setRangeFontSize(start, end, value),
    lineHeight: (value) => node.setRangeLineHeight(start, end, value),
    letterSpacing: (value) => node.setRangeLetterSpacing(start, end, value),
    textCase: (value) => node.setRangeTextCase(start, end, value),
    textDecoration: (value) => node.setRangeTextDecoration(start, end, value),
    fills: (value) => node.setRangeFills(start, end, value)
  };
  const values = {
    fontName,
    fontSize: params.fontSize,
    lineHeight: params.lineHeight !== void 0 ? toLineHeight(params.lineHeight) : void 0,
    letterSpacing: params.letterSpacing !== void 0 ? toLetterSpacing(params.letterSpacing) : void 0,
    textCase: params.textCase,
    textDecoration: params.textDecoration,
    fills: params.color !== void 0 ? [solidPaint(params.color)] : void 0
  };
  const applied = [];
  for (const [key, value] of Object.entries(values)) {
    if (value === void 0) continue;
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
    "maxLines"
  ];
  for (const key of nodeOnlyKeys) {
    if (params[key] === void 0) continue;
    node[key] = params[key];
    applied.push(key);
  }
  return { id: node.id, name: node.name, applied, range: hasRange ? { start, end } : void 0 };
}
async function getAvailableFonts(params) {
  var _a;
  const query = (params.query || "").toLowerCase();
  const limit = (_a = params.limit) != null ? _a : 50;
  const fonts = await figma.listAvailableFontsAsync();
  const stylesByFamily = /* @__PURE__ */ new Map();
  for (const font of fonts) {
    const family = font.fontName.family;
    if (query && family.toLowerCase().indexOf(query) === -1) continue;
    if (!stylesByFamily.has(family)) stylesByFamily.set(family, []);
    stylesByFamily.get(family).push(font.fontName.style);
  }
  const families = Array.from(stylesByFamily.entries()).slice(0, limit).map(([family, styles]) => ({ family, styles }));
  return { totalFamilies: stylesByFamily.size, families };
}
async function setLayoutGrids(params) {
  const node = await getNodeOrThrow(params.nodeId);
  if (!("layoutGrids" in node)) throw new Error(`${node.type} does not support layout grids`);
  node.layoutGrids = (params.grids || []).map(buildLayoutGrid);
  return { id: node.id, name: node.name, gridCount: node.layoutGrids.length };
}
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
  if (params.description !== void 0) component.description = params.description;
  return __spreadProps(__spreadValues({}, summarizeNode(component)), { key: component.key });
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
  return __spreadProps(__spreadValues({}, summarizeNode(componentSet)), {
    variants: componentSet.children.map((child) => ({ id: child.id, name: child.name }))
  });
}
async function addComponentProperty(params) {
  const node = await getComponentOrSetOrThrow(params.componentId);
  const options = params.preferredValues ? { preferredValues: params.preferredValues } : void 0;
  const propertyKey = node.addComponentProperty(params.name, params.type, params.defaultValue, options);
  return { componentId: node.id, propertyKey, definitions: node.componentPropertyDefinitions };
}
async function editComponentProperty(params) {
  const node = await getComponentOrSetOrThrow(params.componentId);
  const newValues = {};
  if (params.newName !== void 0) newValues.name = params.newName;
  if (params.defaultValue !== void 0) newValues.defaultValue = params.defaultValue;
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
  node.componentPropertyReferences = __spreadValues(__spreadValues({}, node.componentPropertyReferences || {}), references);
  return { id: node.id, name: node.name, references: node.componentPropertyReferences };
}
async function setInstanceProperties(params) {
  const instance = await getInstanceOrThrow(params.instanceId);
  instance.setProperties(resolveInstanceProperties(instance, params.properties || {}));
  const mainComponent = await instance.getMainComponentAsync();
  return {
    id: instance.id,
    name: instance.name,
    mainComponentName: mainComponent ? mainComponent.name : void 0,
    componentProperties: instance.componentProperties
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
    componentSetId: set ? set.id : void 0,
    properties: describePropertyDefinitions(definitionsOwner.componentPropertyDefinitions),
    variants: node.type === "COMPONENT_SET" ? node.children.map((variant) => ({ id: variant.id, name: variant.name, variantProperties: variant.variantProperties })) : void 0,
    defaultVariantId: node.type === "COMPONENT_SET" ? node.defaultVariant.id : void 0,
    variantProperties: node.type === "COMPONENT" ? node.variantProperties : void 0,
    propertyLinks: describePropertyLinks(node.type === "COMPONENT_SET" ? node.defaultVariant : node)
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
async function getLocalVariables(params) {
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  const variables = await figma.variables.getLocalVariablesAsync();
  const selectedCollections = params.collectionId ? collections.filter((collection) => collection.id === params.collectionId) : collections;
  return {
    collections: selectedCollections.map((collection) => ({
      id: collection.id,
      name: collection.name,
      defaultModeId: collection.defaultModeId,
      modes: collection.modes,
      variables: variables.filter((variable) => variable.variableCollectionId === collection.id).map(describeVariable)
    }))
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
  if (params.description !== void 0) variable.description = params.description;
  if (params.scopes) variable.scopes = params.scopes;
  for (const [modeKey, value] of Object.entries(params.values || {})) {
    const modeId = resolveModeId(collection, modeKey);
    variable.setValueForMode(modeId, await toVariableValue(value, variable.resolvedType));
  }
  return describeVariable(variable);
}
async function setVariableValue(params) {
  var _a;
  const variable = await getVariableOrThrow(params.variableId);
  const collection = await getCollectionOrThrow(variable.variableCollectionId);
  const modeId = resolveModeId(collection, (_a = params.mode) != null ? _a : collection.defaultModeId);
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
  var _a;
  const { target = "fills", paintIndex = 0 } = params;
  const node = await getNodeOrThrow(params.nodeId);
  if (!(target in node)) throw new Error(`${node.type} does not support ${target}`);
  const variable = await getVariableOrThrow(params.variableId);
  const paints = node[target].slice();
  if (paintIndex > paints.length) throw new Error(`paintIndex ${paintIndex} is past the end of ${paints.length} ${target}`);
  const basePaint = (_a = paints[paintIndex]) != null ? _a : solidPaint("#000000");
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
async function createPaintStyle(params) {
  const style = figma.createPaintStyle();
  style.name = params.name;
  style.paints = (params.paints || []).map(buildPaint);
  if (params.description !== void 0) style.description = params.description;
  return { id: style.id, name: style.name, key: style.key };
}
async function createTextStyle(params) {
  const fontName = { family: params.fontFamily || "Inter", style: params.fontStyle || "Regular" };
  await figma.loadFontAsync(fontName);
  const style = figma.createTextStyle();
  style.name = params.name;
  style.fontName = fontName;
  if (params.fontSize !== void 0) style.fontSize = params.fontSize;
  if (params.lineHeight !== void 0) style.lineHeight = toLineHeight(params.lineHeight);
  if (params.letterSpacing !== void 0) style.letterSpacing = toLetterSpacing(params.letterSpacing);
  if (params.textCase !== void 0) style.textCase = params.textCase;
  if (params.textDecoration !== void 0) style.textDecoration = params.textDecoration;
  if (params.paragraphSpacing !== void 0) style.paragraphSpacing = params.paragraphSpacing;
  if (params.description !== void 0) style.description = params.description;
  return { id: style.id, name: style.name, key: style.key, fontName };
}
async function createEffectStyle(params) {
  const style = figma.createEffectStyle();
  style.name = params.name;
  style.effects = (params.effects || []).map(buildEffect);
  if (params.description !== void 0) style.description = params.description;
  return { id: style.id, name: style.name, key: style.key };
}
async function applyStyle(params) {
  const node = await getNodeOrThrow(params.nodeId);
  const setters = {
    fill: "setFillStyleIdAsync",
    stroke: "setStrokeStyleIdAsync",
    text: "setTextStyleIdAsync",
    effect: "setEffectStyleIdAsync",
    grid: "setGridStyleIdAsync"
  };
  const setterName = setters[params.target];
  if (!setterName) throw new Error(`Invalid target: ${params.target}`);
  if (typeof node[setterName] !== "function") throw new Error(`${node.type} cannot take a ${params.target} style`);
  if (params.target === "text") {
    await loadFontsOfTextNode(node);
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
async function setReactions(params) {
  const node = await getNodeOrThrow(params.nodeId);
  if (!("reactions" in node)) throw new Error(`${node.type} does not support prototype reactions`);
  const newReactions = (params.reactions || []).map(buildReaction);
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
const PLUGIN_SESSION = {
  id: Math.random().toString(36).slice(2, 10) + Date.now().toString(36),
  startedAt: (/* @__PURE__ */ new Date()).toISOString()
};
const pluginCodeState = {};
async function executePluginCode(params) {
  if (!params.code) throw new Error("Missing code parameter");
  const run = compilePluginCode(params.code);
  const tracker = createCreationTracker();
  const createdNodeSink = params[CREATED_NODE_SINK];
  const reportCreatedNodes = () => {
    if (Array.isArray(createdNodeSink)) createdNodeSink.push(...tracker.created.nodes.map((node) => node.id));
  };
  let result;
  try {
    result = await run(tracker.figma, params.args === void 0 ? {} : params.args, pluginCodeState);
  } catch (error) {
    reportCreatedNodes();
    const created = listStillPresent(tracker.created);
    const rollback = params.rollback ? await removeCreated(created, tracker.createdNodeIds) : void 0;
    throw new Error(describePluginCodeError(error, created, rollback));
  }
  reportCreatedNodes();
  return { result: toSerializable(result), plugin: PLUGIN_SESSION };
}
function compilePluginCode(code) {
  const AsyncFunction = Object.getPrototypeOf(async function() {
  }).constructor;
  try {
    return new AsyncFunction("figma", "args", "state", code);
  } catch (error) {
    throw new Error(`Code did not compile: ${describeThrown(error)}${describeErrorLocation(error)}`);
  }
}
function createCreationTracker() {
  const created = { nodes: [], styles: [], variables: [], collections: [] };
  const createdNodeIds = /* @__PURE__ */ new Set();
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
    }
  });
}
function listStillPresent(created) {
  return {
    nodes: created.nodes.filter((node) => !node.removed),
    styles: created.styles,
    variables: created.variables,
    collections: created.collections
  };
}
async function removeCreated(created, createdNodeIds) {
  const keptIds = [];
  const failedIds = [];
  for (const node of created.nodes) {
    if (node.removed) continue;
    const holdsExistingNode = typeof node.findAll === "function" && node.findAll((descendant) => !createdNodeIds.has(descendant.id)).length > 0;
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
    created.collections.length ? `collections ${created.collections.map((collection) => collection.id).join(", ")}` : ""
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
    mainComponentId: mainComponent ? mainComponent.id : void 0,
    mainComponentName: mainComponent ? mainComponent.name : void 0,
    componentSetId: set ? set.id : void 0,
    componentProperties: instance.componentProperties,
    nestedInstances: instance.findAllWithCriteria({ types: ["INSTANCE"] }).map((nested) => ({ id: nested.id, name: nested.name, isExposed: nested.isExposedInstance === true }))
  };
}
function describePropertyDefinitions(definitions) {
  return Object.entries(definitions).map(([key, definition]) => ({
    key,
    name: key.split("#")[0],
    type: definition.type,
    defaultValue: definition.defaultValue,
    variantOptions: definition.variantOptions
  }));
}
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
    valuesByMode
  };
}
async function placeNewNode(node, params, defaultName) {
  var _a, _b;
  node.name = params.name || defaultName;
  if (params.width !== void 0 || params.height !== void 0) {
    node.resize((_a = params.width) != null ? _a : node.width, (_b = params.height) != null ? _b : node.height);
  }
  if (params.fillColor !== void 0 && "fills" in node) node.fills = [solidPaint(params.fillColor)];
  if (params.parentId) {
    const parent = await getNodeOrThrow(params.parentId);
    if (!("appendChild" in parent)) throw new Error(`Parent ${parent.id} cannot contain children`);
    parent.appendChild(node);
  } else {
    figma.currentPage.appendChild(node);
  }
  if (params.x !== void 0) node.x = params.x;
  if (params.y !== void 0) node.y = params.y;
}
function summarizeNode(node) {
  return {
    id: node.id,
    name: node.name,
    type: node.type,
    x: "x" in node ? node.x : void 0,
    y: "y" in node ? node.y : void 0,
    width: "width" in node ? node.width : void 0,
    height: "height" in node ? node.height : void 0,
    parentId: node.parent ? node.parent.id : void 0
  };
}
function findPageOf(node) {
  let current = node;
  while (current && current.type !== "PAGE") current = current.parent;
  if (!current) throw new Error(`Node ${node.id} is not on a page`);
  return current;
}
function parseColor(color) {
  var _a;
  if (typeof color === "string") {
    let hex = color.trim().replace(/^#/, "");
    if (hex.length === 3 || hex.length === 4) hex = hex.split("").map((digit) => digit + digit).join("");
    if (!/^[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/.test(hex)) throw new Error(`Invalid hex color: ${color}`);
    const channel = (offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return { r: channel(0), g: channel(2), b: channel(4), a: hex.length === 8 ? channel(6) : 1 };
  }
  if (color && typeof color === "object" && "r" in color && "g" in color && "b" in color) {
    return { r: color.r, g: color.g, b: color.b, a: (_a = color.a) != null ? _a : 1 };
  }
  throw new Error(`Invalid color: ${JSON.stringify(color)}`);
}
function solidPaint(color, opacity) {
  const { r, g, b, a } = parseColor(color);
  return { type: "SOLID", color: { r, g, b }, opacity: opacity != null ? opacity : a };
}
function buildPaint(spec) {
  var _a, _b, _c;
  if (!spec || !spec.type) throw new Error("Each paint needs a type");
  if (spec.type === "SOLID") {
    const paint = solidPaint(spec.color, spec.opacity);
    if (spec.visible !== void 0) paint.visible = spec.visible;
    return paint;
  }
  if (spec.type === "IMAGE") {
    if (!spec.imageHash) throw new Error("IMAGE paints need an imageHash (use set_image_fill to upload an image)");
    return { type: "IMAGE", imageHash: spec.imageHash, scaleMode: spec.scaleMode || "FILL", opacity: (_a = spec.opacity) != null ? _a : 1 };
  }
  if (spec.type.indexOf("GRADIENT_") === 0) {
    const stops = spec.stops || [];
    if (stops.length < 2) throw new Error("Gradients need at least two stops");
    return {
      type: spec.type,
      gradientTransform: gradientTransformForAngle((_b = spec.angle) != null ? _b : 0),
      gradientStops: stops.map((stop) => ({ position: stop.position, color: parseColor(stop.color) })),
      opacity: (_c = spec.opacity) != null ? _c : 1
    };
  }
  throw new Error(`Unsupported paint type: ${spec.type}`);
}
function gradientTransformForAngle(angleDegrees) {
  const radians = angleDegrees * Math.PI / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  return [
    [cos, sin, 0.5 - 0.5 * cos - 0.5 * sin],
    [-sin, cos, 0.5 + 0.5 * sin - 0.5 * cos]
  ];
}
function buildEffect(spec) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  const visible = (_a = spec.visible) != null ? _a : true;
  if (spec.type === "DROP_SHADOW" || spec.type === "INNER_SHADOW") {
    const effect = {
      type: spec.type,
      color: parseColor((_b = spec.color) != null ? _b : "#00000040"),
      offset: { x: (_d = (_c = spec.offset) == null ? void 0 : _c.x) != null ? _d : 0, y: (_f = (_e = spec.offset) == null ? void 0 : _e.y) != null ? _f : 4 },
      radius: (_g = spec.radius) != null ? _g : 8,
      spread: (_h = spec.spread) != null ? _h : 0,
      visible,
      blendMode: spec.blendMode || "NORMAL"
    };
    if (spec.type === "DROP_SHADOW" && spec.showShadowBehindNode !== void 0) {
      effect.showShadowBehindNode = spec.showShadowBehindNode;
    }
    return effect;
  }
  if (spec.type === "LAYER_BLUR" || spec.type === "BACKGROUND_BLUR") {
    return { type: spec.type, blurType: "NORMAL", radius: (_i = spec.radius) != null ? _i : 8, visible };
  }
  throw new Error(`Unsupported effect type: ${spec.type}`);
}
function buildLayoutGrid(spec) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const color = parseColor((_a = spec.color) != null ? _a : "#FF000019");
  if (spec.pattern === "GRID") {
    return { pattern: "GRID", sectionSize: (_b = spec.sectionSize) != null ? _b : 8, visible: (_c = spec.visible) != null ? _c : true, color };
  }
  const alignment = spec.alignment || "STRETCH";
  const grid = {
    pattern: spec.pattern,
    alignment,
    gutterSize: (_d = spec.gutterSize) != null ? _d : 20,
    count: (_e = spec.count) != null ? _e : 12,
    visible: (_f = spec.visible) != null ? _f : true,
    color
  };
  if (alignment !== "CENTER") grid.offset = (_g = spec.offset) != null ? _g : 0;
  if (alignment !== "STRETCH") grid.sectionSize = (_h = spec.sectionSize) != null ? _h : 60;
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
async function resolveFontName(node, params, rangeStart) {
  if (!params.fontFamily && !params.fontStyle) return void 0;
  const current = rangeStart !== void 0 && node.characters.length > 0 ? node.getRangeFontName(rangeStart, rangeStart + 1) : node.fontName;
  const currentFont = current === figma.mixed ? { family: "Inter", style: "Regular" } : current;
  return { family: params.fontFamily || currentFont.family, style: params.fontStyle || currentFont.style };
}
function buildReaction(spec) {
  var _a, _b;
  const trigger = { type: spec.trigger };
  if (spec.trigger === "AFTER_TIMEOUT") trigger.timeout = ((_a = spec.delayMs) != null ? _a : 800) / 1e3;
  if (["MOUSE_ENTER", "MOUSE_LEAVE", "MOUSE_UP", "MOUSE_DOWN"].indexOf(spec.trigger) !== -1) {
    trigger.delay = ((_b = spec.delayMs) != null ? _b : 0) / 1e3;
  }
  return { trigger, actions: [buildAction(spec)] };
}
function buildAction(spec) {
  const navigationByAction = {
    navigate: "NAVIGATE",
    swap: "SWAP",
    overlay: "OVERLAY",
    scroll_to: "SCROLL_TO",
    change_to: "CHANGE_TO"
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
    preserveScrollPosition: false
  };
}
function buildTransition(spec) {
  var _a, _b;
  if (!spec || spec.type === "INSTANT") return null;
  const transition = {
    type: spec.type,
    easing: { type: spec.easing || "EASE_OUT" },
    duration: ((_a = spec.durationMs) != null ? _a : 300) / 1e3
  };
  if (["MOVE_IN", "MOVE_OUT", "PUSH", "SLIDE_IN", "SLIDE_OUT"].indexOf(spec.type) !== -1) {
    transition.direction = spec.direction || "LEFT";
    transition.matchLayers = (_b = spec.matchLayers) != null ? _b : false;
  }
  return transition;
}
function toSerializable(value) {
  if (value === void 0) return null;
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
function describeCommands() {
  return { commands: typeof COMMAND_CATALOG === "undefined" ? [] : COMMAND_CATALOG };
}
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
  } catch (e) {
    return "default";
  }
}
const OWNER_PLUGIN_DATA_KEY = "talkToFigmaOwner";
const PAIRING_CODE_STORAGE_KEY = "pairingCode";
const REQUEST_OWNER = Symbol("requestOwner");
const CREATED_NODE_SINK = Symbol("createdNodeSink");
const NODE_CREATING_COMMAND = /^(create_|clone_node$|combine_as_variants$|group_nodes$|boolean_operation$|flatten_nodes$)/;
const MAX_OWNER_FIELD_LENGTH = 500;
async function runOwnedCommand(command, params, owner) {
  const requestOwner = parseOwner(owner);
  const createdNodeIds = [];
  const ownedParams = Object.assign({}, params || {}, { [REQUEST_OWNER]: requestOwner, [CREATED_NODE_SINK]: createdNodeIds });
  let result;
  try {
    result = await handleCommand(command, ownedParams);
  } finally {
    if (requestOwner !== void 0) await stampCommandOutput(command, result, createdNodeIds, requestOwner);
  }
  return result;
}
async function stampCommandOutput(command, result, createdNodeIds, owner) {
  try {
    const nodeIds = NODE_CREATING_COMMAND.test(command) ? collectResultNodeIds(result) : [];
    if (command === "clone_node") await clearDescendantOwners(nodeIds);
    await stampOwner([...createdNodeIds, ...nodeIds], owner);
  } catch (error) {
    console.error("Could not stamp node owners:", error);
  }
}
async function getNodeOwners(params) {
  if (!Array.isArray(params.nodeIds)) throw new Error("nodeIds must be an array");
  const nodes = [];
  for (const nodeId of params.nodeIds) {
    const node = await figma.getNodeByIdAsync(nodeId);
    if (!node) throw new Error(`Node not found: ${nodeId}`);
    nodes.push(describeNodeOwner(node));
  }
  return { nodes };
}
async function claimNodes(params) {
  const owner = params[REQUEST_OWNER];
  if (owner === void 0) throw new Error("The relay did not recognise this MCP server as a session, so it cannot claim nodes. Check that the server and `bun socket` share ~/.talk-to-figma/pairing-code (or the same TALK_TO_FIGMA_HOME), then join the channel again");
  if (!Array.isArray(params.nodeIds) || params.nodeIds.length === 0) throw new Error("nodeIds must list at least one node");
  const claimed = await stampOwner(params.nodeIds, owner);
  return { claimed, owner };
}
function describeSelectionOwners() {
  return {
    nodes: figma.currentPage.selection.map(describeNodeOwner),
    context: { fileName: figma.root.name, pageId: figma.currentPage.id, pageName: figma.currentPage.name }
  };
}
async function loadPairingCode() {
  const code = await figma.clientStorage.getAsync(PAIRING_CODE_STORAGE_KEY);
  return typeof code === "string" ? code : "";
}
async function savePairingCode(code) {
  await figma.clientStorage.setAsync(PAIRING_CODE_STORAGE_KEY, typeof code === "string" ? code.trim() : "");
}
function describeNodeOwner(node) {
  const description = { id: node.id, name: node.name, type: node.type };
  for (let current = node; current && current.type !== "DOCUMENT"; current = current.parent) {
    const owner = readOwner(current);
    if (owner !== void 0) return Object.assign(description, { owner, ownerNodeId: current.id });
  }
  return description;
}
async function stampOwner(nodeIds, owner) {
  const stamped = [];
  const serializedOwner = JSON.stringify(owner);
  for (const nodeId of new Set(nodeIds)) {
    const node = typeof nodeId === "string" ? await figma.getNodeByIdAsync(nodeId) : null;
    if (!node || node.removed || typeof node.setPluginData !== "function") continue;
    node.setPluginData(OWNER_PLUGIN_DATA_KEY, serializedOwner);
    stamped.push(node.id);
  }
  return stamped;
}
async function clearDescendantOwners(nodeIds) {
  for (const nodeId of nodeIds) {
    const node = await figma.getNodeByIdAsync(nodeId);
    if (!node || typeof node.findAll !== "function") continue;
    for (const descendant of node.findAll((candidate) => readOwner(candidate) !== void 0)) {
      descendant.setPluginData(OWNER_PLUGIN_DATA_KEY, "");
    }
  }
}
function readOwner(node) {
  if (typeof node.getPluginData !== "function") return void 0;
  const stored = node.getPluginData(OWNER_PLUGIN_DATA_KEY);
  if (!stored) return void 0;
  try {
    return parseOwner(JSON.parse(stored));
  } catch (e) {
    return void 0;
  }
}
function parseOwner(value) {
  if (!value || typeof value !== "object") return void 0;
  const { id, label } = value;
  if (typeof id !== "string" || id.length === 0 || id.length > MAX_OWNER_FIELD_LENGTH) return void 0;
  return { id, label: typeof label === "string" ? label.slice(0, MAX_OWNER_FIELD_LENGTH) : id };
}
function collectResultNodeIds(result) {
  if (!result || typeof result !== "object") return [];
  const ids = [];
  if (typeof result.id === "string") ids.push(result.id);
  for (const key of ["ids", "nodeIds"]) {
    if (Array.isArray(result[key])) ids.push(...result[key].filter((id) => typeof id === "string"));
  }
  for (const key of ["nodes", "created", "results"]) {
    if (Array.isArray(result[key])) ids.push(...result[key].filter((entry) => entry && typeof entry.id === "string").map((entry) => entry.id));
  }
  return ids;
}
