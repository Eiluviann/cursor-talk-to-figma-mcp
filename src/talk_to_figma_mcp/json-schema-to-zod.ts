import { z } from 'zod';

type JsonSchema = Record<string, unknown>;

type LiteralValue = string | number | boolean | null;

/**
 * Converts the JSON Schema subset that zod-to-json-schema emits for tool inputs
 * (objects, arrays, primitives, enums, const, anyOf, type unions and numeric or
 * length bounds) into a zod schema. Keywords outside that subset are ignored, and
 * a schema with no recognisable type accepts any value, so an unexpected schema
 * loosens validation instead of rejecting valid calls.
 *
 * @param schema A JSON Schema node.
 * @returns The equivalent zod schema.
 */
export function convertJsonSchemaToZod(schema: unknown): z.ZodTypeAny {
	if (!isRecord(schema)) return z.unknown();
	return withDescription(convertUndescribedSchema(schema), schema);
}

/**
 * Converts an object schema into the zod shape that `McpServer.tool` expects.
 *
 * @param schema A JSON Schema with `type: 'object'`.
 * @returns One zod schema per property; properties not listed in `required` are optional.
 */
export function convertObjectSchemaToShape(schema: JsonSchema): z.ZodRawShape {
	const properties = isRecord(schema.properties) ? schema.properties : {};
	const requiredNames = new Set(readStringArray(schema.required));
	return Object.fromEntries(
		Object.entries(properties).map(([propertyName, propertySchema]) => {
			const propertyZodSchema = convertJsonSchemaToZod(propertySchema);
			return [propertyName, requiredNames.has(propertyName) ? propertyZodSchema : propertyZodSchema.optional()];
		}),
	);
}

function convertUndescribedSchema(schema: JsonSchema): z.ZodTypeAny {
	if (Array.isArray(schema.anyOf)) return createUnion(schema.anyOf.map(convertJsonSchemaToZod));
	if ('const' in schema) return convertConst(schema.const);
	if (Array.isArray(schema.enum)) return convertEnum(schema.enum);
	if (Array.isArray(schema.type)) {
		return createUnion(schema.type.map((typeName: unknown) => convertTypedSchema(typeName, schema)));
	}
	return convertTypedSchema(schema.type, schema);
}

function convertTypedSchema(typeName: unknown, schema: JsonSchema): z.ZodTypeAny {
	switch (typeName) {
		case 'string':
			return convertStringSchema(schema);
		case 'number':
			return applyNumberBounds(z.number(), schema);
		case 'integer':
			return applyNumberBounds(z.number().int(), schema);
		case 'boolean':
			return z.boolean();
		case 'null':
			return z.null();
		case 'array':
			return convertArraySchema(schema);
		case 'object':
			return convertObjectSchema(schema);
		default:
			return z.unknown();
	}
}

function convertStringSchema(schema: JsonSchema): z.ZodString {
	const withMinimumLength = isFiniteNumber(schema.minLength) ? z.string().min(schema.minLength) : z.string();
	return isFiniteNumber(schema.maxLength) ? withMinimumLength.max(schema.maxLength) : withMinimumLength;
}

function applyNumberBounds(numberSchema: z.ZodNumber, schema: JsonSchema): z.ZodNumber {
	const bounds: ReadonlyArray<[unknown, (bounded: z.ZodNumber, limit: number) => z.ZodNumber]> = [
		[schema.minimum, (bounded, limit) => bounded.gte(limit)],
		[schema.maximum, (bounded, limit) => bounded.lte(limit)],
		[schema.exclusiveMinimum, (bounded, limit) => bounded.gt(limit)],
		[schema.exclusiveMaximum, (bounded, limit) => bounded.lt(limit)],
	];
	return bounds.reduce(
		(bounded, [limit, applyBound]) => (isFiniteNumber(limit) ? applyBound(bounded, limit) : bounded),
		numberSchema,
	);
}

function convertArraySchema(schema: JsonSchema): z.ZodTypeAny {
	const arraySchema = z.array(convertJsonSchemaToZod(schema.items));
	const withMinimumItems = isFiniteNumber(schema.minItems) ? arraySchema.min(schema.minItems) : arraySchema;
	return isFiniteNumber(schema.maxItems) ? withMinimumItems.max(schema.maxItems) : withMinimumItems;
}

function convertObjectSchema(schema: JsonSchema): z.ZodTypeAny {
	const hasProperties = isRecord(schema.properties);
	const additionalPropertiesSchema = isRecord(schema.additionalProperties) ? schema.additionalProperties : undefined;
	if (!hasProperties && additionalPropertiesSchema !== undefined) {
		return z.record(convertJsonSchemaToZod(additionalPropertiesSchema));
	}
	const objectSchema = z.object(convertObjectSchemaToShape(schema));
	if (schema.additionalProperties === true) return objectSchema.passthrough();
	// zod-to-json-schema writes `additionalProperties: false` for zod's default stripping objects, so false is not made strict.
	return additionalPropertiesSchema === undefined
		? objectSchema
		: objectSchema.catchall(convertJsonSchemaToZod(additionalPropertiesSchema));
}

function convertConst(value: unknown): z.ZodTypeAny {
	return isLiteralValue(value) ? z.literal(value) : z.unknown();
}

function convertEnum(values: readonly unknown[]): z.ZodTypeAny {
	const stringValues = values.filter((value): value is string => typeof value === 'string');
	const [firstString, ...otherStrings] = stringValues;
	if (firstString !== undefined && stringValues.length === values.length) return z.enum([firstString, ...otherStrings]);
	return createUnion(values.map(convertConst));
}

function createUnion(options: readonly z.ZodTypeAny[]): z.ZodTypeAny {
	const [firstOption, secondOption, ...otherOptions] = options;
	if (firstOption === undefined) return z.never();
	if (secondOption === undefined) return firstOption;
	return z.union([firstOption, secondOption, ...otherOptions]);
}

function withDescription(zodSchema: z.ZodTypeAny, schema: JsonSchema): z.ZodTypeAny {
	return typeof schema.description === 'string' ? zodSchema.describe(schema.description) : zodSchema;
}

function readStringArray(value: unknown): string[] {
	return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
}

function isLiteralValue(value: unknown): value is LiteralValue {
	return value === null || ['string', 'number', 'boolean'].includes(typeof value);
}

function isFiniteNumber(value: unknown): value is number {
	return typeof value === 'number' && Number.isFinite(value);
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}
