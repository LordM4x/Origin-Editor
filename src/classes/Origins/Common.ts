// For comparisons in conditions
export type Comparison = '==' | '!=' | '>' | '>=' | '<' | '<=' | 'equals';

// For mathematical operations
export type MathOperation = '+' | '-' | '*' | '/' | '%';

// For targeting entities
export type Target = "self" | "other";

// For coordinate positioning
export type PositionType = "origin" | "offset";

// For shape types in visibility checks
export type ShapeType = "collider" | "outline";

// For fluid handling in visibility checks
export type FluidHandling = "any" | "source_only" | "none";

// For entity groups (docs list specific values)
export type EntityGroup = "neutral" | "hostile" | "passive" | "water_creature" | "arthropod";

// For equipment slots
export type EquipmentSlot = "mainhand" | "offhand" | "head" | "chest" | "legs" | "feet";

export type AttributeModifierTypes  = "addition" | "multiply_base" | "multiply_total";

// Core Minecraft types
export type NamespacedID = `${string}:${string}`

export type Dictionary<T> = { [key: string]: T };

 
 // JSON content types
export type JSONObject = { [key: string]: any }
export type JSONValue = string | number | boolean | JSONObject | JSONValue[]
 
 // Resource types
export type MCFunction = string[]
export type LootTable = JSONObject
export type Predicate = JSONObject
export type Recipe = JSONObject
export type Tag = { values: string[] }

// Packmcmeta
export type PackMcMeta = {
    pack: {
        description: {translate: `${string}.${string}.$     {string}`} | string,
        pack_format: 15 | 18 | 26 | 41 | 48 | 57 | 61 | 71 | 80 | 81 | 88
    }
}