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