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

// Enums for all the Type categories (Curated from Docs)
export enum ActionType {
    APPLY_EFFECT = "apply_effect",
    CHANCE = "chance",
    DAMAGE = "damage",
    EFFECT = "effect",
    EXECUTE_COMMAND = "execute_command",
    EXPLOSION = "explosion",
    EXTINGUISH = "extinguish",
    FEED = "feed",
    HEAL = "heal",
    MODIFY = "modify",
    PARTICLE = "particle",
    PLAY_SOUND = "play_sound",
    SET_ON_FIRE = "set_on_fire",
    SPAWN_ENTITY = "spawn_entity",
    SUMMON_ENTITY = "summon_entity",
    SWAP = "swap",
    TELEPORT = "teleport",
    TRIGGER = "trigger",
    WAIT = "wait"
}

export enum EntityConditionType {
    ALWAYS_TRUE = "always_true",
    AMOUNT = "amount",
    AND = "and",
    BIOME = "biome",
    BLOCK_COLLISION = "block_collision",
    BLOCK_IN_RAY = "block_in_ray",
    BLOCK_LOOK = "block_look",
    CAN_SEE = "can_see",
    COMMAND = "command",
    COMPARE_RESOURCE = "compare_resource",
    CONTAINS = "contains",
    DAMAGE_CONDITION = "damage_condition",
    DIFFERENCE = "difference",
    DISTANCE = "distance",
    EFFECT = "effect",
    ELYTRA_FLIGHT = "elytra_flight",
    EMPTY = "empty",
    ENTITY_GROUP = "entity_group",
    EQUAL = "equal",
    EQUIPPED = "equipped",
    EXISTS = "exists",
    FALL_DISTANCE = "fall_distance",
    FLUID = "fluid",
    FOOD_LEVEL = "food_level",
    GAMEMODE = "gamemode",
    GROUNDED = "grounded",
    HEALTH = "health",
    IN_BLOCK = "in_block",
    IN_RAIN = "in_rain",
    IN_SET = "in_set",
    INVERT = "invert",
    ITEM = "item",
    ITEM_COOLDOWN = "item_cooldown",
    ITEM_DURABILITY = "item_durability",
    ITEM_IN_SLOT = "item_in_slot",
    ITEM_NBT = "item_nbt",
    LIGHT_LEVEL = "light_level",
    LIVING = "living",
    LOCATION = "location",
    NBT = "nbt",
    OR = "or",
    ORIGIN = "origin",
    PASSIVE = "passive",
    POWER = "power",
    POWER_ACTIVE = "power_active",
    PREVENTED = "prevented",
    PROJECTILE = "projectile",
    RANDOM_CHANCE = "random_chance",
    REACTION = "reaction",
    RELATIVE_ROTATION = "relative_rotation",
    RIDING = "riding",
    SATURATION_LEVEL = "saturation_level",
    SCOREBOARD = "scoreboard",
    SLEEPING = "sleeping",
    SNEAKING = "sneaking",
    STATUS_EFFECT = "status_effect",
    SUBMERGED_IN = "submerged_in",
    TAG = "tag",
    TEMPERATURE = "temperature",
    TIME = "time",
    TOOL_ENCHANTMENT = "tool_enchantment",
    UNDERWATER = "underwater",
    USING_ITEM = "using_item",
    WEARING = "wearing",
    WEATHER = "weather",
    XP_LEVEL = "xp_level",
    XP_POINTS = "xp_points"
}

export enum BiEntityConditionType {
    ACTOR_CONDITION = "actor_condition",
    ATTACK_TARGET = "attack_target",
    ATTACKER = "attacker",
    CAN_SEE = "can_see",
    DISTANCE = "distance",
    EQUAL = "equal",
    IN_SET = "in_set",
    OWNER = "owner",
    RELATIVE_ROTATION = "relative_rotation",
    RIDING = "riding",
    RIDING_RECURSIVE = "riding_recursive",
    RIDING_ROOT = "riding_root",
    TARGET_CONDITION = "target_condition"
}

export enum PowerType {
    ACTIVE_SELF = "active_self",
    ACTIVE_TARGET = "active_target",
    ATTRIBUTE = "attribute",
    CONDITIONED_ATTRIBUTE = "conditioned_attribute",
    DAMAGE_PROTECTION = "damage_protection",
    EFFECT_IMMUNITY = "effect_immunity",
    ELYTRA = "elytra",
    ENTITY_GROUP = "entity_group",
    INVULNERABILITY = "invulnerability",
    MODIFY_DAMAGE_DEALT = "modify_damage_dealt",
    MODIFY_DAMAGE_TAKEN = "modify_damage_taken",
    MODIFY_EXHAUSTION = "modify_exhaustion",
    MODIFY_FALL_DAMAGE = "modify_fall_damage",
    MODIFY_JUMP = "modify_jump",
    MODIFY_PROJECTILE_DAMAGE = "modify_projectile_damage",
    MODIFY_SWIM_SPEED = "modify_swim_speed",
    MODIFY_XP_GAIN = "modify_xp_gain",
    MULTIPLE = "multiple",
    PARTICLE = "particle",
    PREVENT_ENTITY_USE = "prevent_entity_use",
    PREVENT_ITEM_USE = "prevent_item_use",
    RESTRICT_ARMOR = "restrict_armor",
    RESTRICT_INVENTORY = "restrict_inventory",
    SELF_GLOW = "self_glow",
    SHOW_IN_TOOLTIP = "show_in_tooltip",
    TARGET = "target",
    TOGGLE = "toggle"
}