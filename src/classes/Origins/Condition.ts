import { Comparison, EquipmentSlot, FluidHandling, ShapeType } from "./Common";

//#region Entity Conditions

export enum EntityConditionType {
    ABILITY = "ability",
    ADVANCEMENT = "advancement",
    AIR = "air",
    ATTRIBUTE = "attribute",
    BIOME = "biome",
    BLOCK_COLLISION = "block_collision",
    BLOCK_IN_RADIUS = "block_in_radius",
    BRIGHTNESS = "brightness",
    CLIMBING = "climbing",
    COLLIDED_HORIZONTALLY = "collided_horizontally",
    COMMAND = "command",
    CREATIVE_FLYING = "creative_flying",
    DAYTIME = "daytime",
    DIMENSION = "dimension",
    DISTANCE_FROM_COORDINATES = "distance_from_coordinates",
    ELYTRA_FLIGHT_POSSIBLE = "elytra_flight_possible",
    ENCHANTMENT = "enchantment",
    ENTITY_GROUP = "entity_group",
    ENTITY_TYPE = "entity_type",
    EQUIPPED_ITEM = "equipped_item",
    EXISTS = "exists",
    EXPOSED_TO_SKY = "exposed_to_sky",
    EXPOSED_TO_SUN = "exposed_to_sun",
    FALL_DISTANCE = "fall_distance",
    FALL_FLYING = "fall_flying",
    FLUID_HEIGHT = "fluid_height",
    FOOD_LEVEL = "food_level",
    GAMEMODE = "gamemode",
    GLOWING = "glowing",
    HEALTH = "health",
    IN_BLOCK_ANYWHERE = "in_block_anywhere",
    IN_BLOCK = "in_block",
    IN_RAIN = "in_rain",
    IN_SNOW = "in_snow",
    IN_TAG = "in_tag",
    IN_THUNDERSTORM = "in_thunderstorm",
    INVENTORY = "inventory",
    INVISIBLE = "invisible",
    LIVING = "living",
    MOVING = "moving",
    NBT = "nbt",
    ON_BLOCK = "on_block",
    ON_FIRE = "on_fire",
    ORIGIN = "origin",
    PASSENGER_RECURSIVE = "passenger_recursive",
    PASSENGER = "passenger",
    POWER_ACTIVE = "power_active",
    POWER_TYPE = "power_type",
    POWER = "power",
    PREDICATE = "predicate",
    RAYCAST = "raycast",
    RELATIVE_HEALTH = "relative_health",
    RESOURCE = "resource",
    RIDING_RECURSIVE = "riding_recursive",
    RIDING_ROOT = "riding_root",
    RIDING = "riding",
    SATURATION_LEVEL = "saturation_level",
    SCOREBOARD = "scoreboard",
    SET_SIZE = "set_size",
    SNEAKING = "sneaking",
    SPRINTING = "sprinting",
    STATUS_EFFECT = "status_effect",
    SUBMERGED_IN = "submerged_in",
    SWIMMING = "swimming",
    TAMED = "tamed",
    TIME_OF_DAY = "time_of_day",
    USING_EFFECTIVE_TOOL = "using_effective_tool",
    USING_ITEM = "using_item",
    XP_LEVELS = "xp_levels",
    XP_POINTS = "xp_points"
}

export interface Condition<T extends string = string> {
    type: T;
}

export interface AbilityCondition extends Condition<EntityConditionType.ABILITY> {
    type: EntityConditionType.ABILITY;
    ability: string;
}

export interface AdvancementCondition extends Condition<EntityConditionType.ADVANCEMENT> {
    type: EntityConditionType.ADVANCEMENT;
    advancement: string;
}

export interface AirCondition extends Condition<EntityConditionType.AIR> {
    type: EntityConditionType.AIR;
    comparison: Comparison;
    compare_to: number;
}

export interface AttributeCondition extends Condition<EntityConditionType.ATTRIBUTE> {
    type: EntityConditionType.ATTRIBUTE;
    attribute: string;
    comparison: Comparison;
    compare_to: number;
}

export interface EntityBiomeCondition extends Condition<EntityConditionType.BIOME> {
    type: EntityConditionType.BIOME;
    biome: string;
}

export interface BlockCollisionCondition extends Condition<EntityConditionType.BLOCK_COLLISION> {
    type: EntityConditionType.BLOCK_COLLISION;
    block_condition: BlockCondition;
}

export interface BlockInRadiusCondition extends Condition<EntityConditionType.BLOCK_IN_RADIUS> {
    type: EntityConditionType.BLOCK_IN_RADIUS;
    radius: number;
    block_condition: BlockCondition;
}

export interface BrightnessCondition extends Condition<EntityConditionType.BRIGHTNESS> {
    type: EntityConditionType.BRIGHTNESS;
    comparison: Comparison;
    compare_to: number;
}

export interface ClimbingCondition extends Condition<EntityConditionType.CLIMBING> {
    type: EntityConditionType.CLIMBING;
}

export interface CollidedHorizontallyCondition extends Condition<EntityConditionType.COLLIDED_HORIZONTALLY> {
    type: EntityConditionType.COLLIDED_HORIZONTALLY;
}

export interface CommandCondition extends Condition<EntityConditionType.COMMAND> {
    type: EntityConditionType.COMMAND;
    command: string;
    comparison: Comparison;
    compare_to: number;
}

export interface CreativeFlyingCondition extends Condition<EntityConditionType.CREATIVE_FLYING> {
    type: EntityConditionType.CREATIVE_FLYING;
}

export interface DaytimeCondition extends Condition<EntityConditionType.DAYTIME> {
    type: EntityConditionType.DAYTIME;
}

export interface DimensionCondition extends Condition<EntityConditionType.DIMENSION> {
    type: EntityConditionType.DIMENSION;
    dimension: string;
}

export interface DistanceFromCoordinatesCondition extends Condition<EntityConditionType.DISTANCE_FROM_COORDINATES> {
    type: EntityConditionType.DISTANCE_FROM_COORDINATES;
    coordinates: [number, number, number];
    comparison: Comparison;
    compare_to: number;
}

export interface ElytraFlightPossibleCondition extends Condition<EntityConditionType.ELYTRA_FLIGHT_POSSIBLE> {
    type: EntityConditionType.ELYTRA_FLIGHT_POSSIBLE;
}

export interface EnchantmentCondition extends Condition<EntityConditionType.ENCHANTMENT> {
    type: EntityConditionType.ENCHANTMENT;
    enchantment: string;
    comparison: Comparison;
    compare_to: number;
}

export interface EntityGroupCondition extends Condition<EntityConditionType.ENTITY_GROUP> {
    type: EntityConditionType.ENTITY_GROUP;
    group: string;
}

export interface EntityTypeCondition extends Condition<EntityConditionType.ENTITY_TYPE> {
    type: EntityConditionType.ENTITY_TYPE;
    entity_type: string;
}

export interface EquippedItemCondition extends Condition<EntityConditionType.EQUIPPED_ITEM> {
    type: EntityConditionType.EQUIPPED_ITEM;
    equipment_slot: EquipmentSlot;
    item_condition: ItemCondition;
}

export interface ExistsCondition extends Condition<EntityConditionType.EXISTS> {
    type: EntityConditionType.EXISTS;
}

export interface ExposedToSkyCondition extends Condition<EntityConditionType.EXPOSED_TO_SKY> {
    type: EntityConditionType.EXPOSED_TO_SKY;
}

export interface ExposedToSunCondition extends Condition<EntityConditionType.EXPOSED_TO_SUN> {
    type: EntityConditionType.EXPOSED_TO_SUN;
}

export interface FallDistanceCondition extends Condition<EntityConditionType.FALL_DISTANCE> {
    type: EntityConditionType.FALL_DISTANCE;
    comparison: Comparison;
    compare_to: number;
}

export interface FallFlyingCondition extends Condition<EntityConditionType.FALL_FLYING> {
    type: EntityConditionType.FALL_FLYING;
}

export interface FluidHeightCondition extends Condition<EntityConditionType.FLUID_HEIGHT> {
    type: EntityConditionType.FLUID_HEIGHT;
    fluid: string;
    comparison: Comparison;
    compare_to: number;
}

export interface FoodLevelCondition extends Condition<EntityConditionType.FOOD_LEVEL> {
    type: EntityConditionType.FOOD_LEVEL;
    comparison: Comparison;
    compare_to: number;
}

export interface GamemodeCondition extends Condition<EntityConditionType.GAMEMODE> {
    type: EntityConditionType.GAMEMODE;
    gamemode: "survival" | "creative" | "adventure" | "spectator";
}

export interface GlowingCondition extends Condition<EntityConditionType.GLOWING> {
    type: EntityConditionType.GLOWING;
}

export interface HealthCondition extends Condition<EntityConditionType.HEALTH> {
    type: EntityConditionType.HEALTH;
    comparison: Comparison;
    compare_to: number;
}

export interface InBlockAnywhereCondition extends Condition<EntityConditionType.IN_BLOCK_ANYWHERE> {
    type: EntityConditionType.IN_BLOCK_ANYWHERE;
    block_condition: BlockCondition;
}

export interface InBlockCondition extends Condition<EntityConditionType.IN_BLOCK> {
    type: EntityConditionType.IN_BLOCK;
    block_condition: BlockCondition;
}

export interface InRainCondition extends Condition<EntityConditionType.IN_RAIN> {
    type: EntityConditionType.IN_RAIN;
}

export interface InSnowCondition extends Condition<EntityConditionType.IN_SNOW> {
    type: EntityConditionType.IN_SNOW;
}

export interface InTagCondition extends Condition<EntityConditionType.IN_TAG> {
    type: EntityConditionType.IN_TAG;
    tag: string;
}

export interface InThunderstormCondition extends Condition<EntityConditionType.IN_THUNDERSTORM> {
    type: EntityConditionType.IN_THUNDERSTORM;
}

export interface InventoryCondition extends Condition<EntityConditionType.INVENTORY> {
    type: EntityConditionType.INVENTORY;
    item_condition: ItemCondition;
    comparison: Comparison;
    compare_to: number;
}

export interface InvisibleCondition extends Condition<EntityConditionType.INVISIBLE> {
    type: EntityConditionType.INVISIBLE;
}

export interface LivingCondition extends Condition<EntityConditionType.LIVING> {
    type: EntityConditionType.LIVING;
}

export interface MovingCondition extends Condition<EntityConditionType.MOVING> {
    type: EntityConditionType.MOVING;
}

export interface NBTCondition extends Condition<EntityConditionType.NBT> {
    type: EntityConditionType.NBT;
    nbt: string;
}

export interface OnBlockCondition extends Condition<EntityConditionType.ON_BLOCK> {
    type: EntityConditionType.ON_BLOCK;
    block_condition: BlockCondition;
}

export interface OnFireCondition extends Condition<EntityConditionType.ON_FIRE> {
    type: EntityConditionType.ON_FIRE;
}

export interface OriginCondition extends Condition<EntityConditionType.ORIGIN> {
    type: EntityConditionType.ORIGIN;
    origin: string;
    layer: string;
}

export interface PassengerRecursiveCondition extends Condition<EntityConditionType.PASSENGER_RECURSIVE> {
    type: EntityConditionType.PASSENGER_RECURSIVE;
}

export interface PassengerCondition extends Condition<EntityConditionType.PASSENGER> {
    type: EntityConditionType.PASSENGER;
}

export interface PowerActiveCondition extends Condition<EntityConditionType.POWER_ACTIVE> {
    type: EntityConditionType.POWER_ACTIVE;
    power: string;
}

export interface PowerTypeCondition extends Condition<EntityConditionType.POWER_TYPE> {
    type: EntityConditionType.POWER_TYPE;
    power_type: string;
}

export interface PowerCondition extends Condition<EntityConditionType.POWER> {
    type: EntityConditionType.POWER;
    power: string;
}

export interface PredicateCondition extends Condition<EntityConditionType.PREDICATE> {
    type: EntityConditionType.PREDICATE;
    predicate: string;
}

export interface RaycastCondition extends Condition<EntityConditionType.RAYCAST> {
    type: EntityConditionType.RAYCAST;
    distance: number;
    block_condition: BlockCondition;
}

export interface RelativeHealthCondition extends Condition<EntityConditionType.RELATIVE_HEALTH> {
    type: EntityConditionType.RELATIVE_HEALTH;
    comparison: Comparison;
    compare_to: number;
}

export interface ResourceCondition extends Condition<EntityConditionType.RESOURCE> {
    type: EntityConditionType.RESOURCE;
    resource: string;
    comparison: Comparison;
    compare_to: number;
}

export interface EntityRidingRecursiveCondition extends Condition<EntityConditionType.RIDING_RECURSIVE> {
    type: EntityConditionType.RIDING_RECURSIVE;
}

export interface EntityRidingRootCondition extends Condition<EntityConditionType.RIDING_ROOT> {
    type: EntityConditionType.RIDING_ROOT;
}

export interface EntityRidingCondition extends Condition<EntityConditionType.RIDING> {
    type: EntityConditionType.RIDING;
}

export interface SaturationLevelCondition extends Condition<EntityConditionType.SATURATION_LEVEL> {
    type: EntityConditionType.SATURATION_LEVEL;
    comparison: Comparison;
    compare_to: number;
}

export interface ScoreboardCondition extends Condition<EntityConditionType.SCOREBOARD> {
    type: EntityConditionType.SCOREBOARD;
    objective: string;
    comparison: Comparison;
    compare_to: number;
}

export interface SetSizeCondition extends Condition<EntityConditionType.SET_SIZE> {
    type: EntityConditionType.SET_SIZE;
    set: string;
    comparison: Comparison;
    compare_to: number;
}

export interface SneakingCondition extends Condition<EntityConditionType.SNEAKING> {
    type: EntityConditionType.SNEAKING;
}

export interface SprintingCondition extends Condition<EntityConditionType.SPRINTING> {
    type: EntityConditionType.SPRINTING;
}

export interface StatusEffectCondition extends Condition<EntityConditionType.STATUS_EFFECT> {
    type: EntityConditionType.STATUS_EFFECT;
    effect: string;
    amplifier?: number;
}

export interface SubmergedInCondition extends Condition<EntityConditionType.SUBMERGED_IN> {
    type: EntityConditionType.SUBMERGED_IN;
    fluid: string;
}

export interface SwimmingCondition extends Condition<EntityConditionType.SWIMMING> {
    type: EntityConditionType.SWIMMING;
}

export interface TamedCondition extends Condition<EntityConditionType.TAMED> {
    type: EntityConditionType.TAMED;
}

export interface TimeOfDayCondition extends Condition<EntityConditionType.TIME_OF_DAY> {
    type: EntityConditionType.TIME_OF_DAY;
    comparison: Comparison;
    compare_to: number;
}

export interface UsingEffectiveToolCondition extends Condition<EntityConditionType.USING_EFFECTIVE_TOOL> {
    type: EntityConditionType.USING_EFFECTIVE_TOOL;
}

export interface UsingItemCondition extends Condition<EntityConditionType.USING_ITEM> {
    type: EntityConditionType.USING_ITEM;
    item_condition: ItemCondition;
}

export interface XpLevelsCondition extends Condition<EntityConditionType.XP_LEVELS> {
    type: EntityConditionType.XP_LEVELS;
    comparison: Comparison;
    compare_to: number;
}

export interface XpPointsCondition extends Condition<EntityConditionType.XP_POINTS> {
    type: EntityConditionType.XP_POINTS;
    comparison: Comparison;
    compare_to: number;
}

export type EntityCondition =
    | AbilityCondition
    | AdvancementCondition
    | AirCondition
    | AttributeCondition
    | BiomeCondition
    | BlockCollisionCondition
    | BlockInRadiusCondition
    | BrightnessCondition
    | ClimbingCondition
    | CollidedHorizontallyCondition
    | CommandCondition
    | CreativeFlyingCondition
    | DaytimeCondition
    | DimensionCondition
    | DistanceFromCoordinatesCondition
    | ElytraFlightPossibleCondition
    | EnchantmentCondition
    | EntityGroupCondition
    | EntityTypeCondition
    | EquippedItemCondition
    | ExistsCondition
    | ExposedToSkyCondition
    | ExposedToSunCondition
    | FallDistanceCondition
    | FallFlyingCondition
    | FluidHeightCondition
    | FoodLevelCondition
    | GamemodeCondition
    | GlowingCondition
    | HealthCondition
    | InBlockAnywhereCondition
    | InBlockCondition
    | InRainCondition
    | InSnowCondition
    | InTagCondition
    | InThunderstormCondition
    | InventoryCondition
    | InvisibleCondition
    | LivingCondition
    | MovingCondition
    | NBTCondition
    | OnBlockCondition
    | OnFireCondition
    | OriginCondition
    | PassengerRecursiveCondition
    | PassengerCondition
    | PowerActiveCondition
    | PowerTypeCondition
    | PowerCondition
    | PredicateCondition
    | RaycastCondition
    | RelativeHealthCondition
    | ResourceCondition
    | RidingRecursiveCondition
    | RidingRootCondition
    | RidingCondition
    | SaturationLevelCondition
    | ScoreboardCondition
    | SetSizeCondition
    | SneakingCondition
    | SprintingCondition
    | StatusEffectCondition
    | SubmergedInCondition
    | SwimmingCondition
    | TamedCondition
    | TimeOfDayCondition
    | UsingEffectiveToolCondition
    | UsingItemCondition
    | XpLevelsCondition
    | XpPointsCondition;

//#endregion
//#region BiEntity Conditions

export enum BiEntityConditionType {
    ATTACK_TARGET = "attack_target",
    ATTACKER = "attacker",
    CAN_SEE = "can_see",
    DISTANCE = "distance",
    IN_SET = "in_set",
    OWNER = "owner",
    RELATIVE_ROTATION = "relative_rotation",
    RIDING_RECURSIVE = "riding_recursive",
    RIDING_ROOT = "riding_root",
    RIDING = "riding",
    ACTOR_CONDITION = "actor_condition",
    BOTH = "both",
    EITHER = "either",
    EQUAL = "equal",
    INVERT = "invert",
    TARGET_CONDITION = "target_condition",
    UNDIRECTED = "undirected"
}

export interface AttackTargetCondition extends Condition<BiEntityConditionType.ATTACK_TARGET> {
    type: BiEntityConditionType.ATTACK_TARGET;
}

export interface AttackerCondition extends Condition<BiEntityConditionType.ATTACKER> {
    type: BiEntityConditionType.ATTACKER;
}

export interface CanSeeCondition extends Condition<BiEntityConditionType.CAN_SEE> {
    type: BiEntityConditionType.CAN_SEE;
    shape_type: ShapeType;
    fluid_handling: FluidHandling;
}

export interface DistanceCondition extends Condition<BiEntityConditionType.DISTANCE> {
    type: BiEntityConditionType.DISTANCE;
    comparison: Comparison;
    compare_to: number;
}

export interface InSetCondition extends Condition<BiEntityConditionType.IN_SET> {
    type: BiEntityConditionType.IN_SET;
    set: string;
}

export interface OwnerCondition extends Condition<BiEntityConditionType.OWNER> {
    type: BiEntityConditionType.OWNER;
}

export interface RelativeRotationCondition extends Condition<BiEntityConditionType.RELATIVE_ROTATION> {
    type: BiEntityConditionType.RELATIVE_ROTATION;
    axes: Array<"x" | "y" | "z">;
    actor_rotation: string;
    target_rotation: string;
    comparison: Comparison;
    compare_to: number;
}

export interface RidingRecursiveCondition extends Condition<BiEntityConditionType.RIDING_RECURSIVE> {
    type: BiEntityConditionType.RIDING_RECURSIVE;
}

export interface RidingRootCondition extends Condition<BiEntityConditionType.RIDING_ROOT> {
    type: BiEntityConditionType.RIDING_ROOT;
}

export interface RidingCondition extends Condition<BiEntityConditionType.RIDING> {
    type: BiEntityConditionType.RIDING;
}

export interface ActorCondition extends Condition<BiEntityConditionType.ACTOR_CONDITION> {
    type: BiEntityConditionType.ACTOR_CONDITION;
    condition: EntityCondition;
}

export interface BothCondition extends Condition<BiEntityConditionType.BOTH> {
    type: BiEntityConditionType.BOTH;
    condition: EntityCondition;
}

export interface EitherCondition extends Condition<BiEntityConditionType.EITHER> {
    type: BiEntityConditionType.EITHER;
    condition: EntityCondition;
}

export interface EqualCondition extends Condition<BiEntityConditionType.EQUAL> {
    type: BiEntityConditionType.EQUAL;
}

export interface InvertCondition extends Condition<BiEntityConditionType.INVERT> {
    type: BiEntityConditionType.INVERT;
    condition: BiEntityCondition;
}

export interface TargetCondition extends Condition<BiEntityConditionType.TARGET_CONDITION> {
    type: BiEntityConditionType.TARGET_CONDITION;
    condition: EntityCondition;
}

export interface UndirectedCondition extends Condition<BiEntityConditionType.UNDIRECTED> {
    type: BiEntityConditionType.UNDIRECTED;
    condition: EntityCondition;
}

export type BiEntityCondition =
    | AttackTargetCondition
    | AttackerCondition
    | CanSeeCondition
    | DistanceCondition
    | InSetCondition
    | OwnerCondition
    | RelativeRotationCondition
    | RidingRecursiveCondition
    | RidingRootCondition
    | RidingCondition
    | ActorCondition
    | BothCondition
    | EitherCondition
    | EqualCondition
    | InvertCondition
    | TargetCondition
    | UndirectedCondition;

//#endregion
//#region Block Conditions

export enum BlockConditionType {
    ADJACENT = "adjacent",
    ATTACHABLE = "attachable",
    BLAST_RESISTANCE = "blast_resistance",
    BLOCK_ENTITY = "block_entity",
    BLOCK_STATE = "block_state",
    BLOCK = "block",
    COMMAND = "command",
    DISTANCE_FROM_COORDINATES = "distance_from_coordinates",
    EXPOSED_TO_SKY = "exposed_to_sky",
    FLUID = "fluid",
    HARDNESS = "hardness",
    HEIGHT = "height",
    IN_TAG = "in_tag",
    LIGHT_BLOCKING = "light_blocking",
    LIGHT_LEVEL = "light_level",
    MOVEMENT_BLOCKING = "movement_blocking",
    NBT = "nbt",
    REPLACEABLE = "replaceable",
    SLIPPERINESS = "slipperiness",
    WATER_LOGGBLE = "water_loggable"
}

export interface AdjacentBlockCondition extends Condition<BlockConditionType.ADJACENT> {
    type: BlockConditionType.ADJACENT;
    condition: BlockCondition;
    direction: "up" | "down" | "north" | "south" | "east" | "west";
}

export interface AttachableBlockCondition extends Condition<BlockConditionType.ATTACHABLE> {
    type: BlockConditionType.ATTACHABLE;
    condition: BlockCondition;
}

export interface BlastResistanceBlockCondition extends Condition<BlockConditionType.BLAST_RESISTANCE> {
    type: BlockConditionType.BLAST_RESISTANCE;
    comparison: Comparison;
    compare_to: number;
}

export interface BlockEntityBlockCondition extends Condition<BlockConditionType.BLOCK_ENTITY> {
    type: BlockConditionType.BLOCK_ENTITY;
    condition: BlockCondition;
}

export interface BlockStateBlockCondition extends Condition<BlockConditionType.BLOCK_STATE> {
    type: BlockConditionType.BLOCK_STATE;
    property: string;
    comparison: Comparison;
    compare_to: string | number | boolean;
}

export interface BlockBlockCondition extends Condition<BlockConditionType.BLOCK> {
    type: BlockConditionType.BLOCK;
    block: string;
}

export interface CommandBlockCondition extends Condition<BlockConditionType.COMMAND> {
    type: BlockConditionType.COMMAND;
    command: string;
    comparison: Comparison;
    compare_to: number;
}

export interface DistanceFromCoordinatesBlockCondition extends Condition<BlockConditionType.DISTANCE_FROM_COORDINATES> {
    type: BlockConditionType.DISTANCE_FROM_COORDINATES;
    coordinates: [number, number, number];
    comparison: Comparison;
    compare_to: number;
}

export interface ExposedToSkyBlockCondition extends Condition<BlockConditionType.EXPOSED_TO_SKY> {
    type: BlockConditionType.EXPOSED_TO_SKY;
}

export interface FluidBlockCondition extends Condition<BlockConditionType.FLUID> {
    type: BlockConditionType.FLUID;
    fluid: string;
}

export interface HardnessBlockCondition extends Condition<BlockConditionType.HARDNESS> {
    type: BlockConditionType.HARDNESS;
    comparison: Comparison;
    compare_to: number;
}

export interface HeightBlockCondition extends Condition<BlockConditionType.HEIGHT> {
    type: BlockConditionType.HEIGHT;
    comparison: Comparison;
    compare_to: number;
}

export interface InTagBlockCondition extends Condition<BlockConditionType.IN_TAG> {
    type: BlockConditionType.IN_TAG;
    tag: string;
}

export interface LightBlockingBlockCondition extends Condition<BlockConditionType.LIGHT_BLOCKING> {
    type: BlockConditionType.LIGHT_BLOCKING;
    comparison: Comparison;
    compare_to: number;
}

export interface LightLevelBlockCondition extends Condition<BlockConditionType.LIGHT_LEVEL> {
    type: BlockConditionType.LIGHT_LEVEL;
    comparison: Comparison;
    compare_to: number;
}

export interface MovementBlockingBlockCondition extends Condition<BlockConditionType.MOVEMENT_BLOCKING> {
    type: BlockConditionType.MOVEMENT_BLOCKING;
}

export interface NBTBlockCondition extends Condition<BlockConditionType.NBT> {
    type: BlockConditionType.NBT;
    nbt: string;
}

export interface ReplaceableBlockCondition extends Condition<BlockConditionType.REPLACEABLE> {
    type: BlockConditionType.REPLACEABLE;
}

export interface SlipperinessBlockCondition extends Condition<BlockConditionType.SLIPPERINESS> {
    type: BlockConditionType.SLIPPERINESS;
    comparison: Comparison;
    compare_to: number;
}

export interface WaterLoggableBlockCondition extends Condition<BlockConditionType.WATER_LOGGBLE> {
    type: BlockConditionType.WATER_LOGGBLE;
}

export type BlockCondition =
    | AdjacentBlockCondition
    | AttachableBlockCondition
    | BlastResistanceBlockCondition
    | BlockEntityBlockCondition
    | BlockStateBlockCondition
    | BlockBlockCondition
    | CommandBlockCondition
    | DistanceFromCoordinatesBlockCondition
    | ExposedToSkyBlockCondition
    | FluidBlockCondition
    | HardnessBlockCondition
    | HeightBlockCondition
    | InTagBlockCondition
    | LightBlockingBlockCondition
    | LightLevelBlockCondition
    | MovementBlockingBlockCondition
    | NBTBlockCondition
    | ReplaceableBlockCondition
    | SlipperinessBlockCondition
    | WaterLoggableBlockCondition;

//#endregion
//#region Item Conditions

export enum BiomeConditionType {
    ALWAYS_TRUE = "always_true",
    AND = "and",
    BIOME = "biome",
    BLOCK_IN_RADIUS = "block_in_radius",
    BRIGHTNESS = "brightness",
    CATEGORY = "category",
    DISTANCE_FROM_COORDINATES = "distance_from_coordinates",
    ELEVATION = "elevation",
    FLUID = "fluid",
    HEIGHT = "height",
    IN_TAG = "in_tag",
    LIGHT_LEVEL = "light_level",
    OR = "or",
    PRECIPITATION = "precipitation",
    TEMPERATURE = "temperature"
}

export interface AlwaysTrueBiomeCondition extends Condition<BiomeConditionType.ALWAYS_TRUE> {
    type: BiomeConditionType.ALWAYS_TRUE;
}

export interface AndBiomeCondition extends Condition<BiomeConditionType.AND> {
    type: BiomeConditionType.AND;
    conditions: BiomeCondition[];
}

export interface BiomeBiomeCondition extends Condition<BiomeConditionType.BIOME> {
    type: BiomeConditionType.BIOME;
    biome: string;
}

export interface BlockInRadiusBiomeCondition extends Condition<BiomeConditionType.BLOCK_IN_RADIUS> {
    type: BiomeConditionType.BLOCK_IN_RADIUS;
    radius: number;
    block_condition: BlockCondition;
}

export interface BrightnessBiomeCondition extends Condition<BiomeConditionType.BRIGHTNESS> {
    type: BiomeConditionType.BRIGHTNESS;
    comparison: Comparison;
    compare_to: number;
}

export interface CategoryBiomeCondition extends Condition<BiomeConditionType.CATEGORY> {
    type: BiomeConditionType.CATEGORY;
    category: string;
}

export interface DistanceFromCoordinatesBiomeCondition extends Condition<BiomeConditionType.DISTANCE_FROM_COORDINATES> {
    type: BiomeConditionType.DISTANCE_FROM_COORDINATES;
    coordinates: [number, number, number];
    comparison: Comparison;
    compare_to: number;
}

export interface ElevationBiomeCondition extends Condition<BiomeConditionType.ELEVATION> {
    type: BiomeConditionType.ELEVATION;
    comparison: Comparison;
    compare_to: number;
}

export interface FluidBiomeCondition extends Condition<BiomeConditionType.FLUID> {
    type: BiomeConditionType.FLUID;
    fluid: string;
}

export interface HeightBiomeCondition extends Condition<BiomeConditionType.HEIGHT> {
    type: BiomeConditionType.HEIGHT;
    comparison: Comparison;
    compare_to: number;
}

export interface InTagBiomeCondition extends Condition<BiomeConditionType.IN_TAG> {
    type: BiomeConditionType.IN_TAG;
    tag: string;
}

export interface LightLevelBiomeCondition extends Condition<BiomeConditionType.LIGHT_LEVEL> {
    type: BiomeConditionType.LIGHT_LEVEL;
    comparison: Comparison;
    compare_to: number;
}

export interface OrBiomeCondition extends Condition<BiomeConditionType.OR> {
    type: BiomeConditionType.OR;
    conditions: BiomeCondition[];
}

export interface PrecipitationBiomeCondition extends Condition<BiomeConditionType.PRECIPITATION> {
    type: BiomeConditionType.PRECIPITATION;
    precipitation: "rain" | "snow" | "none";
}

export interface TemperatureBiomeCondition extends Condition<BiomeConditionType.TEMPERATURE> {
    type: BiomeConditionType.TEMPERATURE;
    comparison: Comparison;
    compare_to: number;
}
//#endregion
//#region Biome Conditions
export type BiomeCondition =
    | AlwaysTrueBiomeCondition
    | AndBiomeCondition
    | BiomeBiomeCondition
    | BlockInRadiusBiomeCondition
    | BrightnessBiomeCondition
    | CategoryBiomeCondition
    | DistanceFromCoordinatesBiomeCondition
    | ElevationBiomeCondition
    | FluidBiomeCondition
    | HeightBiomeCondition
    | InTagBiomeCondition
    | LightLevelBiomeCondition
    | OrBiomeCondition
    | PrecipitationBiomeCondition
    | TemperatureBiomeCondition;
//#endregion

//#region Damage Condition
export enum DamageConditionType {
    PROJECTILE = "projectile",
    TYPE = "type",
    IN_TAG = "in_tag",
    NAME = "name",
    AMOUNT = "amount",
    ATTACKER = "attacker"
}

export interface ProjectileDamageCondition extends Condition<DamageConditionType.PROJECTILE> {
    type: DamageConditionType.PROJECTILE;
}

export interface TypeDamageCondition extends Condition<DamageConditionType.TYPE> {
    type: DamageConditionType.TYPE;
    damage_type: string;
}

export interface InTagDamageCondition extends Condition<DamageConditionType.IN_TAG> {
    type: DamageConditionType.IN_TAG;
    tag: string;
}

export interface NameDamageCondition extends Condition<DamageConditionType.NAME> {
    type: DamageConditionType.NAME;
    name: string;
}

export interface AmountDamageCondition extends Condition<DamageConditionType.AMOUNT> {
    type: DamageConditionType.AMOUNT;
    comparison: Comparison;
    compare_to: number;
}

export interface AttackerDamageCondition extends Condition<DamageConditionType.ATTACKER> {
    type: DamageConditionType.ATTACKER;
    condition: EntityCondition;
}

export type DamageCondition =
    | ProjectileDamageCondition
    | TypeDamageCondition
    | InTagDamageCondition
    | NameDamageCondition
    | AmountDamageCondition
    | AttackerDamageCondition;
//#endregion

//#region Fluid Conditions
export enum FluidConditionType {
    EMPTY = "empty",
    IN_TAG = "in_tag",
    STILL = "still"
}

export interface EmptyFluidCondition extends Condition<FluidConditionType.EMPTY> {
    type: FluidConditionType.EMPTY;
}

export interface InTagFluidCondition extends Condition<FluidConditionType.IN_TAG> {
    type: FluidConditionType.IN_TAG;
    tag: string;
}

export interface StillFluidCondition extends Condition<FluidConditionType.STILL> {
    type: FluidConditionType.STILL;
}

export type FluidCondition =
    | EmptyFluidCondition
    | InTagFluidCondition
    | StillFluidCondition;
//#endregion

//#region Item Conditions
export enum ItemConditionType {
    AMOUNT = "amount",
    ARMOR_VALUE = "armor_value",
    DURABILITY = "durability",
    EMPTY = "empty",
    ENCHANTABLE = "enchantable",
    ENCHANTMENT = "enchantment",
    FIREPROOF = "fireproof",
    FOOD = "food",
    FUEL = "fuel",
    HARVEST_LEVEL = "harvest_level",
    HAS_POWER = "has_power",
    INGREDIENT = "ingredient",
    IS_DAMAGEABLE = "is_damageable",
    IS_EQUIPPABLE = "is_equippable",
    MEAT = "meat",
    NBT = "nbt",
    POWER_COUNT = "power_count",
    RELATIVE_DURABILITY = "relative_durability",
    SMELTABLE = "smeltable"
}

export interface AmountItemCondition extends Condition<ItemConditionType.AMOUNT> {
    type: ItemConditionType.AMOUNT;
    comparison: Comparison;
    compare_to: number;
}

export interface ArmorValueItemCondition extends Condition<ItemConditionType.ARMOR_VALUE> {
    type: ItemConditionType.ARMOR_VALUE;
    comparison: Comparison;
    compare_to: number;
}

export interface DurabilityItemCondition extends Condition<ItemConditionType.DURABILITY> {
    type: ItemConditionType.DURABILITY;
    comparison: Comparison;
    compare_to: number;
}

export interface EmptyItemCondition extends Condition<ItemConditionType.EMPTY> {
    type: ItemConditionType.EMPTY;
}

export interface EnchantableItemCondition extends Condition<ItemConditionType.ENCHANTABLE> {
    type: ItemConditionType.ENCHANTABLE;
}

export interface EnchantmentItemCondition extends Condition<ItemConditionType.ENCHANTMENT> {
    type: ItemConditionType.ENCHANTMENT;
    enchantment: string;
    comparison: Comparison;
    compare_to: number;
}

export interface FireproofItemCondition extends Condition<ItemConditionType.FIREPROOF> {
    type: ItemConditionType.FIREPROOF;
}

export interface FoodItemCondition extends Condition<ItemConditionType.FOOD> {
    type: ItemConditionType.FOOD;
}

export interface FuelItemCondition extends Condition<ItemConditionType.FUEL> {
    type: ItemConditionType.FUEL;
}

export interface HarvestLevelItemCondition extends Condition<ItemConditionType.HARVEST_LEVEL> {
    type: ItemConditionType.HARVEST_LEVEL;
    comparison: Comparison;
    compare_to: number;
}

export interface HasPowerItemCondition extends Condition<ItemConditionType.HAS_POWER> {
    type: ItemConditionType.HAS_POWER;
    power: string;
}

export interface IngredientItemCondition extends Condition<ItemConditionType.INGREDIENT> {
    type: ItemConditionType.INGREDIENT;
    ingredient: string;
}

export interface IsDamageableItemCondition extends Condition<ItemConditionType.IS_DAMAGEABLE> {
    type: ItemConditionType.IS_DAMAGEABLE;
}

export interface IsEquippableItemCondition extends Condition<ItemConditionType.IS_EQUIPPABLE> {
    type: ItemConditionType.IS_EQUIPPABLE;
    equipment_slot: EquipmentSlot;
}

export interface MeatItemCondition extends Condition<ItemConditionType.MEAT> {
    type: ItemConditionType.MEAT;
}

export interface NBTItemCondition extends Condition<ItemConditionType.NBT> {
    type: ItemConditionType.NBT;
    nbt: string;
}

export interface PowerCountItemCondition extends Condition<ItemConditionType.POWER_COUNT> {
    type: ItemConditionType.POWER_COUNT;
    comparison: Comparison;
    compare_to: number;
}

export interface RelativeDurabilityItemCondition extends Condition<ItemConditionType.RELATIVE_DURABILITY> {
    type: ItemConditionType.RELATIVE_DURABILITY;
    comparison: Comparison;
    compare_to: number;
}

export interface SmeltableItemCondition extends Condition<ItemConditionType.SMELTABLE> {
    type: ItemConditionType.SMELTABLE;
}

export type ItemCondition =
    | AmountItemCondition
    | ArmorValueItemCondition
    | DurabilityItemCondition
    | EmptyItemCondition
    | EnchantableItemCondition
    | EnchantmentItemCondition
    | FireproofItemCondition
    | FoodItemCondition
    | FuelItemCondition
    | HarvestLevelItemCondition
    | HasPowerItemCondition
    | IngredientItemCondition
    | IsDamageableItemCondition
    | IsEquippableItemCondition
    | MeatItemCondition
    | NBTItemCondition
    | PowerCountItemCondition
    | RelativeDurabilityItemCondition
    | SmeltableItemCondition;
//#endregion

//#redion Meta Conditions
export enum MetaConditionType {
    AND = "and",
    CHANCE = "chance",
    CONSTANT = "constant",
    NOT = "not",
    OR = "or"
}

export interface AndMetaCondition extends Condition<MetaConditionType.AND> {
    type: MetaConditionType.AND;
    conditions: Condition[];
}

export interface ChanceMetaCondition extends Condition<MetaConditionType.CHANCE> {
    type: MetaConditionType.CHANCE;
    chance: number;
}

export interface ConstantMetaCondition extends Condition<MetaConditionType.CONSTANT> {
    type: MetaConditionType.CONSTANT;
    value: boolean;
}

export interface NotMetaCondition extends Condition<MetaConditionType.NOT> {
    type: MetaConditionType.NOT;
    condition: Condition;
}

export interface OrMetaCondition extends Condition<MetaConditionType.OR> {
    type: MetaConditionType.OR;
    conditions: Condition[];
}

export type MetaCondition =
    | AndMetaCondition
    | ChanceMetaCondition
    | ConstantMetaCondition
    | NotMetaCondition
    | OrMetaCondition;
//#endregion

export type AnyCondition =
    | EntityCondition
    | BiEntityCondition
    | BlockCondition
    | BiomeCondition
    | DamageCondition
    | FluidCondition
    | MetaCondition
    | ItemCondition;