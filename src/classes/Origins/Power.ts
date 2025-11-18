import { BiEntityAction, EntityAction } from "./Action";
import { Badge } from "./Badge";
import { AttributeModifierTypes, EquipmentSlot, MathOperation } from "./Common";
import { BiEntityCondition, BlockCondition, DamageCondition, EntityCondition, ItemCondition } from "./Condition";

export interface Power<T extends string = string> {
    type: T;
    name?: string;
    description?: string;
    hidden: boolean;
    loading_priority: number;
    badges: Array<Badge>;
}

export function parsePower(jsonObject: any): Power {
    let tType = jsonObject["type"];
    let tPower: Power;
    switch (tType) {
        case PowerType.ATTRIBUTE_MODIFY_TRANSFER:
            tPower = jsonObject as AttributeModifyTransferPower;
            break;
        case PowerType.ATTRIBUTE:
            tPower = jsonObject as AttributePower;
            break;
        case PowerType.BURN:
            tPower = jsonObject as BurnPower;
            break;
        case PowerType.CLIMBING:
            tPower = jsonObject as ClimbingPower;
            break;
        case PowerType.CONDITIONED_ATTRIBUTE:
            tPower = jsonObject as ConditionedAttributePower;
            break;
        case PowerType.CONDITIONED_RESTRICT_ARMOR:
            tPower = jsonObject as ConditionedRestrictArmorPower;
            break;
        case PowerType.COOLDOWN:
            tPower = jsonObject as CooldownPower;
            break;
        case PowerType.CREATIVE_FLIGHT:
            tPower = jsonObject as CreativeFlightPower;
            break;
        case PowerType.DAMAGE_OVER_TIME:
            tPower = jsonObject as DamageOverTimePower;
            break;
        case PowerType.DISABLE_REGEN:
            tPower = jsonObject as DisableRegenPower;
            break;
        case PowerType.EDIBLE_ITEM:
            tPower = jsonObject as EdibleItemPower;
            break;
        case PowerType.EFFECT_IMMUNITY:
            tPower = jsonObject as EffectImmunityPower;
            break;
        case PowerType.ELYTRA_FLIGHT:
            tPower = jsonObject as ElytraFlightPower;
            break;
        case PowerType.ENTITY_GLOW:
            tPower = jsonObject as EntityGlowPower;
            break;
        case PowerType.ENTITY_GROUP:
            tPower = jsonObject as EntityGroupPower;
            break;
        case PowerType.ENTITY_SET:
            tPower = jsonObject as EntitySetPower;
            break;
        case PowerType.EXHAUST:
            tPower = jsonObject as ExhaustPower;
            break;
        case PowerType.FIRE_IMMUNITY:
            tPower = jsonObject as FireImmunityPower;
            break;
        case PowerType.FIRE_PROJECTILE:
            tPower = jsonObject as FireProjectilePower;
            break;
        case PowerType.FREEZE:
            tPower = jsonObject as FreezePower;
            break;
        case PowerType.GAME_EVENT_LISTENER:
            tPower = jsonObject as GameEventListenerPower;
            break;
        case PowerType.GROUNDED:
            tPower = jsonObject as GroundedPower;
            break;
        case PowerType.IGNORE_WATER:
            tPower = jsonObject as IgnoreWaterPower;
            break;
        case PowerType.INVENTORY:
            tPower = jsonObject as InventoryPower;
            break;
        case PowerType.INVISIBILITY:
            tPower = jsonObject as InvisibilityPower;
            break;
        case PowerType.INVULNERABILITY:
            tPower = jsonObject as InvulnerabilityPower;
            break;
        case PowerType.ITEM_ON_ITEM:
            tPower = jsonObject as ItemOnItemPower;
            break;
        case PowerType.KEEP_INVENTORY:
            tPower = jsonObject as KeepInventoryPower;
            break;
        case PowerType.LAUNCH:
            tPower = jsonObject as LaunchPower;
            break;
        case PowerType.LAVA_VISION:
            tPower = jsonObject as LavaVisionPower;
            break;
        case PowerType.MODEL_COLOR:
            tPower = jsonObject as ModelColorPower;
            break;
        case PowerType.MULTIPLE:
            tPower = jsonObject as MultiplePower;
            break;
        case PowerType.NIGHT_VISION:
            tPower = jsonObject as NightVisionPower;
            break;
        case PowerType.OVERLAY:
            tPower = jsonObject as OverlayPower;
            break;
        case PowerType.PARTICLE:
            tPower = jsonObject as ParticlePower;
            break;
        case PowerType.PHASING:
            tPower = jsonObject as PhasingPower;
            break;
        case PowerType.RECIPE:
            tPower = jsonObject as RecipePower;
            break;
        case PowerType.REPLACE_LOOT_TABLE:
            tPower = jsonObject as ReplaceLootTablePower;
            break;
        case PowerType.RESOURCE:
            tPower = jsonObject as ResourcePower;
            break;
        case PowerType.RESTRICT_ARMOR:
            tPower = jsonObject as RestrictArmorPower;
            break;
        case PowerType.SELF_GLOW:
            tPower = jsonObject as SelfGlowPower;
            break;
        case PowerType.SHADER:
            tPower = jsonObject as ShaderPower;
            break;
        case PowerType.SHAKING:
            tPower = jsonObject as ShakingPower;
            break;
        case PowerType.SIMPLE:
            tPower = jsonObject as SimplePower;
            break;
        case PowerType.STACKING_STATUS_EFFECT:
            tPower = jsonObject as StackingStatusEffectPower;
            break;
        case PowerType.STARTING_EQUIPMENT:
            tPower = jsonObject as StartingEquipmentPower;
            break;
        case PowerType.STATUS_BAR_TEXTURE:
            tPower = jsonObject as StatusBarTexturePower;
            break;
        case PowerType.SWIMMING:
            tPower = jsonObject as SwimmingPower;
            break;
        case PowerType.TOGGLE_NIGHT_VISION:
            tPower = jsonObject as ToggleNightVisionPower;
            break;
        case PowerType.TOGGLE:
            tPower = jsonObject as TogglePower;
            break;
        case PowerType.TOOLTIP:
            tPower = jsonObject as TooltipPower;
            break;
        case PowerType.WALK_ON_FLUID:
            tPower = jsonObject as WalkOnFluidPower;
            break;

        // Action Powers
        case PowerType.ACTION_ON_BEING_USED:
            tPower = jsonObject as ActionOnBeingUsedPower;
            break;
        case PowerType.ACTION_ON_BLOCK_BREAK:
            tPower = jsonObject as ActionOnBlockBreakPower;
            break;
        case PowerType.ACTION_ON_BLOCK_PLACE:
            tPower = jsonObject as ActionOnBlockPlacePower;
            break;
        case PowerType.ACTION_ON_BLOCK_USE:
            tPower = jsonObject as ActionOnBlockUsePower;
            break;
        case PowerType.ACTION_ON_CALLBACK:
            tPower = jsonObject as ActionOnCallbackPower;
            break;
        case PowerType.ACTION_ON_DEATH:
            tPower = jsonObject as ActionOnDeathPower;
            break;
        case PowerType.ACTION_ON_ENTITY_USE:
            tPower = jsonObject as ActionOnEntityUsePower;
            break;
        case PowerType.ACTION_ON_HIT:
            tPower = jsonObject as ActionOnHitPower;
            break;
        case PowerType.ACTION_ON_ITEM_PICKUP:
            tPower = jsonObject as ActionOnItemPickupPower;
            break;
        case PowerType.ACTION_ON_ITEM_USE:
            tPower = jsonObject as ActionOnItemUsePower;
            break;
        case PowerType.ACTION_ON_LAND:
            tPower = jsonObject as ActionOnLandPower;
            break;
        case PowerType.ACTION_ON_WAKE_UP:
            tPower = jsonObject as ActionOnWakeUpPower;
            break;
        case PowerType.ACTION_OVER_TIME:
            tPower = jsonObject as ActionOverTimePower;
            break;
        case PowerType.ACTION_WHEN_DAMAGE_TAKEN:
            tPower = jsonObject as ActionWhenDamageTakenPower;
            break;
        case PowerType.ACTION_WHEN_HIT:
            tPower = jsonObject as ActionWhenHitPower;
            break;
        case PowerType.ACTIVE_SELF:
            tPower = jsonObject as ActiveSelfPower;
            break;
        case PowerType.ATTACKER_ACTION_WHEN_HIT:
            tPower = jsonObject as AttackerActionWhenHitPower;
            break;
        case PowerType.SELF_ACTION_ON_HIT:
            tPower = jsonObject as SelfActionOnHitPower;
            break;
        case PowerType.SELF_ACTION_ON_KILL:
            tPower = jsonObject as SelfActionOnKillPower;
            break;
        case PowerType.SELF_ACTION_WHEN_HIT:
            tPower = jsonObject as SelfActionWhenHitPower;
            break;
        case PowerType.TARGET_ACTION_ON_HIT:
            tPower = jsonObject as TargetActionOnHitPower;
            break;

        // Modify Powers
        case PowerType.MODIFY_AIR_SPEED:
            tPower = jsonObject as ModifyAirSpeedPower;
            break;
        case PowerType.MODIFY_ATTRIBUTE:
            tPower = jsonObject as ModifyAttributePower;
            break;
        case PowerType.MODIFY_BLOCK_RENDER:
            tPower = jsonObject as ModifyBlockRenderPower;
            break;
        case PowerType.MODIFY_BREAK_SPEED:
            tPower = jsonObject as ModifyBreakSpeedPower;
            break;
        case PowerType.MODIFY_CAMERA_SUBMERSION:
            tPower = jsonObject as ModifyCameraSubmersionPower;
            break;
        case PowerType.MODIFY_CRAFTING:
            tPower = jsonObject as ModifyCraftingPower;
            break;
        case PowerType.MODIFY_DAMAGE_DEALT:
            tPower = jsonObject as ModifyDamageDealtPower;
            break;
        case PowerType.MODIFY_DAMAGE_TAKEN:
            tPower = jsonObject as ModifyDamageTakenPower;
            break;
        case PowerType.MODIFY_ENCHANTMENT_LEVEL:
            tPower = jsonObject as ModifyEnchantmentLevelPower;
            break;
        case PowerType.MODIFY_EXHAUSTION:
            tPower = jsonObject as ModifyExhaustionPower;
            break;
        case PowerType.MODIFY_FALLING:
            tPower = jsonObject as ModifyFallingPower;
            break;
        case PowerType.MODIFY_FLUID_RENDER:
            tPower = jsonObject as ModifyFluidRenderPower;
            break;
        case PowerType.MODIFY_FOOD:
            tPower = jsonObject as ModifyFoodPower;
            break;
        case PowerType.MODIFY_GRINDSTONE:
            tPower = jsonObject as ModifyGrindstonePower;
            break;
        case PowerType.MODIFY_HARVEST:
            tPower = jsonObject as ModifyHarvestPower;
            break;
        case PowerType.MODIFY_HEALING:
            tPower = jsonObject as ModifyHealingPower;
            break;
        case PowerType.MODIFY_INSOMNIA_TICKS:
            tPower = jsonObject as ModifyInsomniaTicksPower;
            break;
        case PowerType.MODIFY_JUMP:
            tPower = jsonObject as ModifyJumpPower;
            break;
        case PowerType.MODIFY_LAVA_SPEED:
            tPower = jsonObject as ModifyLavaSpeedPower;
            break;
        case PowerType.MODIFY_PLAYER_SPAWN:
            tPower = jsonObject as ModifyPlayerSpawnPower;
            break;
        case PowerType.MODIFY_PROJECTILE_DAMAGE:
            tPower = jsonObject as ModifyProjectileDamagePower;
            break;
        case PowerType.MODIFY_SLIPPERINESS:
            tPower = jsonObject as ModifySlipperinessPower;
            break;
        case PowerType.MODIFY_STATUS_EFFECT_AMPLIFIER:
            tPower = jsonObject as ModifyStatusEffectAmplifierPower;
            break;
        case PowerType.MODIFY_STATUS_EFFECT_DURATION:
            tPower = jsonObject as ModifyStatusEffectDurationPower;
            break;
        case PowerType.MODIFY_SWIM_SPEED:
            tPower = jsonObject as ModifySwimSpeedPower;
            break;
        case PowerType.MODIFY_VELOCITY:
            tPower = jsonObject as ModifyVelocityPower;
            break;
        case PowerType.MODIFY_XP_GAIN:
            tPower = jsonObject as ModifyXpGainPower;
            break;

        // Prevent Powers
        case PowerType.PREVENT_BEING_USED:
            tPower = jsonObject as PreventBeingUsedPower;
            break;
        case PowerType.PREVENT_BLOCK_PLACE:
            tPower = jsonObject as PreventBlockPlacePower;
            break;
        case PowerType.PREVENT_BLOCK_SELECTION:
            tPower = jsonObject as PreventBlockSelectionPower;
            break;
        case PowerType.PREVENT_BLOCK_USE:
            tPower = jsonObject as PreventBlockUsePower;
            break;
        case PowerType.PREVENT_DEATH:
            tPower = jsonObject as PreventDeathPower;
            break;
        case PowerType.PREVENT_ELYTRA_FLIGHT:
            tPower = jsonObject as PreventElytraFlightPower;
            break;
        case PowerType.PREVENT_ENTITY_COLLISION:
            tPower = jsonObject as PreventEntityCollisionPower;
            break;
        case PowerType.PREVENT_ENTITY_RENDER:
            tPower = jsonObject as PreventEntityRenderPower;
            break;
        case PowerType.PREVENT_ENTITY_USE:
            tPower = jsonObject as PreventEntityUsePower;
            break;
        case PowerType.PREVENT_FEATURE_RENDER:
            tPower = jsonObject as PreventFeatureRenderPower;
            break;
        case PowerType.PREVENT_GAME_EVENT:
            tPower = jsonObject as PreventGameEventPower;
            break;
        case PowerType.PREVENT_ITEM_PICKUP:
            tPower = jsonObject as PreventItemPickupPower;
            break;
        case PowerType.PREVENT_ITEM_USE:
            tPower = jsonObject as PreventItemUsePower;
            break;
        case PowerType.PREVENT_SLEEP:
            tPower = jsonObject as PreventSleepPower;
            break;
        case PowerType.PREVENT_SPRINTING:
            tPower = jsonObject as PreventSprintingPower;
            break;

        default:
            tPower = jsonObject as Power;
            break;
        }
        return tPower;
}

//#region Regular Powers
export enum PowerType {
    ATTRIBUTE_MODIFY_TRANSFER = "attribute_modify_transfer",
    ATTRIBUTE = "attribute",
    BURN = "burn",
    CLIMBING = "climbing",
    CONDITIONED_ATTRIBUTE = "conditioned_attribute",
    CONDITIONED_RESTRICT_ARMOR = "conditioned_restrict_armor",
    COOLDOWN = "cooldown",
    CREATIVE_FLIGHT = "creative_flight",
    DAMAGE_OVER_TIME = "damage_over_time",
    DISABLE_REGEN = "disable_regen",
    EDIBLE_ITEM = "edible_item",
    EFFECT_IMMUNITY = "effect_immunity",
    ELYTRA_FLIGHT = "elytra_flight",
    ENTITY_GLOW = "entity_glow",
    ENTITY_GROUP = "entity_group",
    ENTITY_SET = "entity_set",
    EXHAUST = "exhaust",
    FIRE_IMMUNITY = "fire_immunity",
    FIRE_PROJECTILE = "fire_projectile",
    FREEZE = "freeze",
    GAME_EVENT_LISTENER = "game_event_listener",
    GROUNDED = "grounded",
    IGNORE_WATER = "ignore_water",
    INVENTORY = "inventory",
    INVISIBILITY = "invisibility",
    INVULNERABILITY = "invulnerability",
    ITEM_ON_ITEM = "item_on_item",
    KEEP_INVENTORY = "keep_inventory",
    LAUNCH = "launch",
    LAVA_VISION = "lava_vision",
    MODEL_COLOR = "model_color",
    MULTIPLE = "multiple",
    NIGHT_VISION = "night_vision",
    OVERLAY = "overlay",
    PARTICLE = "particle",
    PHASING = "phasing",
    RECIPE = "recipe",
    REPLACE_LOOT_TABLE = "replace_loot_table",
    RESOURCE = "resource",
    RESTRICT_ARMOR = "restrict_armor",
    SELF_GLOW = "self_glow",
    SHADER = "shader",
    SHAKING = "shaking",
    SIMPLE = "simple",
    STACKING_STATUS_EFFECT = "stacking_status_effect",
    STARTING_EQUIPMENT = "starting_equipment",
    STATUS_BAR_TEXTURE = "status_bar_texture",
    SWIMMING = "swimming",
    TOGGLE_NIGHT_VISION = "toggle_night_vision",
    TOGGLE = "toggle",
    TOOLTIP = "tooltip",
    WALK_ON_FLUID = "walk_on_fluid"
}

export interface AttributeModifyTransferPower extends Power<PowerType.ATTRIBUTE_MODIFY_TRANSFER> {
    type: PowerType.ATTRIBUTE_MODIFY_TRANSFER;
    attribute: string;
    modifier: {
        operation: AttributeModifierTypes;
        value: number;
    };
    source: {
        name: string;
        amount: number;
        operation?: MathOperation;
    };
    condition?: EntityCondition;
}

export interface AttributePower extends Power<PowerType.ATTRIBUTE> {
    type: PowerType.ATTRIBUTE;
    modifier: {
        attribute: string;
        operation: AttributeModifierTypes;
        value: number;
    };
}

export interface BurnPower extends Power<PowerType.BURN> {
    type: PowerType.BURN;
    interval: number;
    burn_duration: number;
    condition?: EntityCondition;
}

export interface ClimbingPower extends Power<PowerType.CLIMBING> {
    type: PowerType.CLIMBING;
    condition?: EntityCondition;
}

export interface ConditionedAttributePower extends Power<PowerType.CONDITIONED_ATTRIBUTE> {
    type: PowerType.CONDITIONED_ATTRIBUTE;
    modifier: {
        attribute: string;
        operation: "addition" | "multiply_base" | "multiply_total";
        value: number;
    };
    condition: EntityCondition;
}

export interface ConditionedRestrictArmorPower extends Power<PowerType.CONDITIONED_RESTRICT_ARMOR> {
    type: PowerType.CONDITIONED_RESTRICT_ARMOR;
    item_condition: ItemCondition;
    condition: EntityCondition;
}

export interface CooldownPower extends Power<PowerType.COOLDOWN> {
    type: PowerType.COOLDOWN;
    cooldown: number;
    power: string;
}

export interface CreativeFlightPower extends Power<PowerType.CREATIVE_FLIGHT> {
    type: PowerType.CREATIVE_FLIGHT;
}

export interface DamageOverTimePower extends Power<PowerType.DAMAGE_OVER_TIME> {
    type: PowerType.DAMAGE_OVER_TIME;
    interval: number;
    damage: number;
    damage_source: string;
    condition?: EntityCondition;
}

export interface DisableRegenPower extends Power<PowerType.DISABLE_REGEN> {
    type: PowerType.DISABLE_REGEN;
}

export interface EdibleItemPower extends Power<PowerType.EDIBLE_ITEM> {
    type: PowerType.EDIBLE_ITEM;
    item: string;
    action?: EntityAction;
}

export interface EffectImmunityPower extends Power<PowerType.EFFECT_IMMUNITY> {
    type: PowerType.EFFECT_IMMUNITY;
    effect: string;
}

export interface ElytraFlightPower extends Power<PowerType.ELYTRA_FLIGHT> {
    type: PowerType.ELYTRA_FLIGHT;
    texture_location: string;
    render_elytra: boolean;
}

export interface EntityGlowPower extends Power<PowerType.ENTITY_GLOW> {
    type: PowerType.ENTITY_GLOW;
    condition: EntityCondition;
    red: number;
    green: number;
    blue: number;
}

export interface EntityGroupPower extends Power<PowerType.ENTITY_GROUP> {
    type: PowerType.ENTITY_GROUP;
    group: string;
}

export interface EntitySetPower extends Power<PowerType.ENTITY_SET> {
    type: PowerType.ENTITY_SET;
    set: string;
}

export interface ExhaustPower extends Power<PowerType.EXHAUST> {
    type: PowerType.EXHAUST;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface FireImmunityPower extends Power<PowerType.FIRE_IMMUNITY> {
    type: PowerType.FIRE_IMMUNITY;
}

export interface FireProjectilePower extends Power<PowerType.FIRE_PROJECTILE> {
    type: PowerType.FIRE_PROJECTILE;
    entity_type: string;
    tag?: string;
    speed: number;
    divergence: number;
    cooldown: number;
    key: {
        key: string;
    };
}

export interface FreezePower extends Power<PowerType.FREEZE> {
    type: PowerType.FREEZE;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface GameEventListenerPower extends Power<PowerType.GAME_EVENT_LISTENER> {
    type: PowerType.GAME_EVENT_LISTENER;
    event: string;
    action: EntityAction;
}

export interface GroundedPower extends Power<PowerType.GROUNDED> {
    type: PowerType.GROUNDED;
}

export interface IgnoreWaterPower extends Power<PowerType.IGNORE_WATER> {
    type: PowerType.IGNORE_WATER;
}

export interface InventoryPower extends Power<PowerType.INVENTORY> {
    type: PowerType.INVENTORY;
    title: string;
    rows: number;
    drop_on_death: boolean;
}

export interface InvisibilityPower extends Power<PowerType.INVISIBILITY> {
    type: PowerType.INVISIBILITY;
}

export interface InvulnerabilityPower extends Power<PowerType.INVULNERABILITY> {
    type: PowerType.INVULNERABILITY;
    damage_condition: DamageCondition;
}

export interface ItemOnItemPower extends Power<PowerType.ITEM_ON_ITEM> {
    type: PowerType.ITEM_ON_ITEM;
    held_item_condition: ItemCondition;
    other_item_condition: ItemCondition;
    result: string;
    result_slot: "held" | "other";
    action?: EntityAction;
}

export interface KeepInventoryPower extends Power<PowerType.KEEP_INVENTORY> {
    type: PowerType.KEEP_INVENTORY;
}

export interface LaunchPower extends Power<PowerType.LAUNCH> {
    type: PowerType.LAUNCH;
    velocity: number;
    cooldown: number;
    key: {
        key: string;
    };
    condition?: EntityCondition;
}

export interface LavaVisionPower extends Power<PowerType.LAVA_VISION> {
    type: PowerType.LAVA_VISION;
    s: number;
}

export interface ModelColorPower extends Power<PowerType.MODEL_COLOR> {
    type: PowerType.MODEL_COLOR;
    red: number;
    green: number;
    blue: number;
    alpha: number;
}

export interface MultiplePower extends Power<PowerType.MULTIPLE> {
    type: PowerType.MULTIPLE;
    powers: string[];
}

export interface NightVisionPower extends Power<PowerType.NIGHT_VISION> {
    type: PowerType.NIGHT_VISION;
    strength: number;
}

export interface OverlayPower extends Power<PowerType.OVERLAY> {
    type: PowerType.OVERLAY;
    texture: string;
    condition?: EntityCondition;
}

export interface ParticlePower extends Power<PowerType.PARTICLE> {
    type: PowerType.PARTICLE;
    particle: string;
    frequency: number;
    count: number;
    speed: number;
    spread: [number, number, number];
    condition?: EntityCondition;
}

export interface PhasingPower extends Power<PowerType.PHASING> {
    type: PowerType.PHASING;
    blacklist: Array<BlockCondition>;
    render_type: "blindness" | "removed";
}

export interface RecipePower extends Power<PowerType.RECIPE> {
    type: PowerType.RECIPE;
    recipe: string;
}

export interface ReplaceLootTablePower extends Power<PowerType.REPLACE_LOOT_TABLE> {
    type: PowerType.REPLACE_LOOT_TABLE;
    entity: string;
    table: string;
}

export interface ResourcePower extends Power<PowerType.RESOURCE> {
    type: PowerType.RESOURCE;
    min: number;
    max: number;
    start_value: number;
    hud_render: {
        should_render: boolean;
        sprite_location?: string;
        bar_index?: number;
    };
}

export interface RestrictArmorPower extends Power<PowerType.RESTRICT_ARMOR> {
    type: PowerType.RESTRICT_ARMOR;
    item_condition: ItemCondition;
}

export interface SelfGlowPower extends Power<PowerType.SELF_GLOW> {
    type: PowerType.SELF_GLOW;
    condition: EntityCondition;
    red: number;
    green: number;
    blue: number;
}

export interface ShaderPower extends Power<PowerType.SHADER> {
    type: PowerType.SHADER;
    shader: string;
    condition?: EntityCondition;
}

export interface ShakingPower extends Power<PowerType.SHAKING> {
    type: PowerType.SHAKING;
    frequency: number;
}

export interface SimplePower extends Power<PowerType.SIMPLE> {
    type: PowerType.SIMPLE;
}

export interface StackingStatusEffectPower extends Power<PowerType.STACKING_STATUS_EFFECT> {
    type: PowerType.STACKING_STATUS_EFFECT;
    effect: string;
    duration: number;
    max_stacks: number;
    condition?: EntityCondition;
}

export interface StartingEquipmentPower extends Power<PowerType.STARTING_EQUIPMENT> {
    type: PowerType.STARTING_EQUIPMENT;
    stack: {
        item: string;
        amount?: number;
        slot?: EquipmentSlot;
    };
}

export interface StatusBarTexturePower extends Power<PowerType.STATUS_BAR_TEXTURE> {
    type: PowerType.STATUS_BAR_TEXTURE;
    texture: string;
    condition?: EntityCondition;
}

export interface SwimmingPower extends Power<PowerType.SWIMMING> {
    type: PowerType.SWIMMING;
}

export interface ToggleNightVisionPower extends Power<PowerType.TOGGLE_NIGHT_VISION> {
    type: PowerType.TOGGLE_NIGHT_VISION;
    strength: number;
    key: {
        key: string;
    };
}

export interface TogglePower extends Power<PowerType.TOGGLE> {
    type: PowerType.TOGGLE;
    active_by_default: boolean;
    key: {
        key: string;
    };
}

export interface TooltipPower extends Power<PowerType.TOOLTIP> {
    type: PowerType.TOOLTIP;
    item_condition: ItemCondition;
    text: string;
}

export interface WalkOnFluidPower extends Power<PowerType.WALK_ON_FLUID> {
    type: PowerType.WALK_ON_FLUID;
    fluid: string;
    condition?: EntityCondition;
}

export type RegularPower =
    | AttributeModifyTransferPower
    | AttributePower
    | BurnPower
    | ClimbingPower
    | ConditionedAttributePower
    | ConditionedRestrictArmorPower
    | CooldownPower
    | CreativeFlightPower
    | DamageOverTimePower
    | DisableRegenPower
    | EdibleItemPower
    | EffectImmunityPower
    | ElytraFlightPower
    | EntityGlowPower
    | EntityGroupPower
    | EntitySetPower
    | ExhaustPower
    | FireImmunityPower
    | FireProjectilePower
    | FreezePower
    | GameEventListenerPower
    | GroundedPower
    | IgnoreWaterPower
    | InventoryPower
    | InvisibilityPower
    | InvulnerabilityPower
    | ItemOnItemPower
    | KeepInventoryPower
    | LaunchPower
    | LavaVisionPower
    | ModelColorPower
    | MultiplePower
    | NightVisionPower
    | OverlayPower
    | ParticlePower
    | PhasingPower
    | RecipePower
    | ReplaceLootTablePower
    | ResourcePower
    | RestrictArmorPower
    | SelfGlowPower
    | ShaderPower
    | ShakingPower
    | SimplePower
    | StackingStatusEffectPower
    | StartingEquipmentPower
    | StatusBarTexturePower
    | SwimmingPower
    | ToggleNightVisionPower
    | TogglePower
    | TooltipPower
    | WalkOnFluidPower;
//#endregion

//# Action-Related Powers
export enum PowerType {
    ACTION_ON_BEING_USED = "action_on_being_used",
    ACTION_ON_BLOCK_BREAK = "action_on_block_break",
    ACTION_ON_BLOCK_PLACE = "action_on_block_place",
    ACTION_ON_BLOCK_USE = "action_on_block_use",
    ACTION_ON_CALLBACK = "action_on_callback",
    ACTION_ON_DEATH = "action_on_death",
    ACTION_ON_ENTITY_USE = "action_on_entity_use",
    ACTION_ON_HIT = "action_on_hit",
    ACTION_ON_ITEM_PICKUP = "action_on_item_pickup",
    ACTION_ON_ITEM_USE = "action_on_item_use",
    ACTION_ON_LAND = "action_on_land",
    ACTION_ON_WAKE_UP = "action_on_wake_up",
    ACTION_OVER_TIME = "action_over_time",
    ACTION_WHEN_DAMAGE_TAKEN = "action_when_damage_taken",
    ACTION_WHEN_HIT = "action_when_hit",
    ACTIVE_SELF = "active_self",
    ATTACKER_ACTION_WHEN_HIT = "attacker_action_when_hit",
    SELF_ACTION_ON_HIT = "self_action_on_hit",
    SELF_ACTION_ON_KILL = "self_action_on_kill",
    SELF_ACTION_WHEN_HIT = "self_action_when_hit",
    TARGET_ACTION_ON_HIT = "target_action_on_hit"
}

export interface ActionOnBeingUsedPower extends Power<PowerType.ACTION_ON_BEING_USED> {
    type: PowerType.ACTION_ON_BEING_USED;
    entity_condition: EntityCondition;
    bientity_action: BiEntityAction;
}

export interface ActionOnBlockBreakPower extends Power<PowerType.ACTION_ON_BLOCK_BREAK> {
    type: PowerType.ACTION_ON_BLOCK_BREAK;
    block_condition: BlockCondition;
    entity_action: EntityAction;
}

export interface ActionOnBlockPlacePower extends Power<PowerType.ACTION_ON_BLOCK_PLACE> {
    type: PowerType.ACTION_ON_BLOCK_PLACE;
    block_condition: BlockCondition;
    entity_action: EntityAction;
}

export interface ActionOnBlockUsePower extends Power<PowerType.ACTION_ON_BLOCK_USE> {
    type: PowerType.ACTION_ON_BLOCK_USE;
    block_condition: BlockCondition;
    entity_action: EntityAction;
}

export interface ActionOnCallbackPower extends Power<PowerType.ACTION_ON_CALLBACK> {
    type: PowerType.ACTION_ON_CALLBACK;
    entity_action: EntityAction;
    execute_chosen_when_orb?: boolean;
}

export interface ActionOnDeathPower extends Power<PowerType.ACTION_ON_DEATH> {
    type: PowerType.ACTION_ON_DEATH;
    entity_action: EntityAction;
}

export interface ActionOnEntityUsePower extends Power<PowerType.ACTION_ON_ENTITY_USE> {
    type: PowerType.ACTION_ON_ENTITY_USE;
    entity_condition: EntityCondition;
    bientity_action: BiEntityAction;
}

export interface ActionOnHitPower extends Power<PowerType.ACTION_ON_HIT> {
    type: PowerType.ACTION_ON_HIT;
    entity_action: EntityAction;
    cooldown: number;
    target_condition?: BiEntityCondition;
}

export interface ActionOnItemPickupPower extends Power<PowerType.ACTION_ON_ITEM_PICKUP> {
    type: PowerType.ACTION_ON_ITEM_PICKUP;
    item_condition: ItemCondition;
    entity_action: EntityAction;
}

export interface ActionOnItemUsePower extends Power<PowerType.ACTION_ON_ITEM_USE> {
    type: PowerType.ACTION_ON_ITEM_USE;
    item_condition: ItemCondition;
    entity_action: EntityAction;
}

export interface ActionOnLandPower extends Power<PowerType.ACTION_ON_LAND> {
    type: PowerType.ACTION_ON_LAND;
    entity_action: EntityAction;
}

export interface ActionOnWakeUpPower extends Power<PowerType.ACTION_ON_WAKE_UP> {
    type: PowerType.ACTION_ON_WAKE_UP;
    entity_action: EntityAction;
}

export interface ActionOverTimePower extends Power<PowerType.ACTION_OVER_TIME> {
    type: PowerType.ACTION_OVER_TIME;
    interval: number;
    entity_action: EntityAction;
    condition?: EntityCondition;
}

export interface ActionWhenDamageTakenPower extends Power<PowerType.ACTION_WHEN_DAMAGE_TAKEN> {
    type: PowerType.ACTION_WHEN_DAMAGE_TAKEN;
    entity_action: EntityAction;
    damage_condition: DamageCondition;
}

export interface ActionWhenHitPower extends Power<PowerType.ACTION_WHEN_HIT> {
    type: PowerType.ACTION_WHEN_HIT;
    entity_action: EntityAction;
    cooldown: number;
    target_condition?: BiEntityCondition;
}

export interface ActiveSelfPower extends Power<PowerType.ACTIVE_SELF> {
    type: PowerType.ACTIVE_SELF;
    entity_action: EntityAction;
    cooldown: number;
    key: {
        key: string;
    };
}

export interface AttackerActionWhenHitPower extends Power<PowerType.ATTACKER_ACTION_WHEN_HIT> {
    type: PowerType.ATTACKER_ACTION_WHEN_HIT;
    entity_action: EntityAction;
    cooldown: number;
    damage_condition: DamageCondition;
}

export interface SelfActionOnHitPower extends Power<PowerType.SELF_ACTION_ON_HIT> {
    type: PowerType.SELF_ACTION_ON_HIT;
    entity_action: EntityAction;
    cooldown: number;
}

export interface SelfActionOnKillPower extends Power<PowerType.SELF_ACTION_ON_KILL> {
    type: PowerType.SELF_ACTION_ON_KILL;
    entity_action: EntityAction;
    target_condition?: BiEntityCondition;
}

export interface SelfActionWhenHitPower extends Power<PowerType.SELF_ACTION_WHEN_HIT> {
    type: PowerType.SELF_ACTION_WHEN_HIT;
    entity_action: EntityAction;
    cooldown: number;
    damage_condition: DamageCondition;
}

export interface TargetActionOnHitPower extends Power<PowerType.TARGET_ACTION_ON_HIT> {
    type: PowerType.TARGET_ACTION_ON_HIT;
    entity_action: EntityAction;
    cooldown: number;
    hud_render: {
        should_render: boolean;
        sprite_location?: string;
        bar_index?: number;
    };
}

export type ActionPower =
    | ActionOnBeingUsedPower
    | ActionOnBlockBreakPower
    | ActionOnBlockPlacePower
    | ActionOnBlockUsePower
    | ActionOnCallbackPower
    | ActionOnDeathPower
    | ActionOnEntityUsePower
    | ActionOnHitPower
    | ActionOnItemPickupPower
    | ActionOnItemUsePower
    | ActionOnLandPower
    | ActionOnWakeUpPower
    | ActionOverTimePower
    | ActionWhenDamageTakenPower
    | ActionWhenHitPower
    | ActiveSelfPower
    | AttackerActionWhenHitPower
    | SelfActionOnHitPower
    | SelfActionOnKillPower
    | SelfActionWhenHitPower
    | TargetActionOnHitPower;
//#endregion

//#region Modifying Powers
export enum PowerType {
    MODIFY_AIR_SPEED = "modify_air_speed",
    MODIFY_ATTRIBUTE = "modify_attribute",
    MODIFY_BLOCK_RENDER = "modify_block_render",
    MODIFY_BREAK_SPEED = "modify_break_speed",
    MODIFY_CAMERA_SUBMERSION = "modify_camera_submersion",
    MODIFY_CRAFTING = "modify_crafting",
    MODIFY_DAMAGE_DEALT = "modify_damage_dealt",
    MODIFY_DAMAGE_TAKEN = "modify_damage_taken",
    MODIFY_ENCHANTMENT_LEVEL = "modify_enchantment_level",
    MODIFY_EXHAUSTION = "modify_exhaustion",
    MODIFY_FALLING = "modify_falling",
    MODIFY_FLUID_RENDER = "modify_fluid_render",
    MODIFY_FOOD = "modify_food",
    MODIFY_GRINDSTONE = "modify_grindstone",
    MODIFY_HARVEST = "modify_harvest",
    MODIFY_HEALING = "modify_healing",
    MODIFY_INSOMNIA_TICKS = "modify_insomnia_ticks",
    MODIFY_JUMP = "modify_jump",
    MODIFY_LAVA_SPEED = "modify_lava_speed",
    MODIFY_PLAYER_SPAWN = "modify_player_spawn",
    MODIFY_PROJECTILE_DAMAGE = "modify_projectile_damage",
    MODIFY_SLIPPERINESS = "modify_slipperiness",
    MODIFY_STATUS_EFFECT_AMPLIFIER = "modify_status_effect_amplifier",
    MODIFY_STATUS_EFFECT_DURATION = "modify_status_effect_duration",
    MODIFY_SWIM_SPEED = "modify_swim_speed",
    MODIFY_VELOCITY = "modify_velocity",
    MODIFY_XP_GAIN = "modify_xp_gain"
}

export interface ModifyAirSpeedPower extends Power<PowerType.MODIFY_AIR_SPEED> {
    type: PowerType.MODIFY_AIR_SPEED;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyAttributePower extends Power<PowerType.MODIFY_ATTRIBUTE> {
    type: PowerType.MODIFY_ATTRIBUTE;
    attribute: string;
    modifier: {
        operation: MathOperation;
        value: number;
    };
    condition?: EntityCondition;
}

export interface ModifyBlockRenderPower extends Power<PowerType.MODIFY_BLOCK_RENDER> {
    type: PowerType.MODIFY_BLOCK_RENDER;
    block_condition: BlockCondition;
    visible: boolean;
}

export interface ModifyBreakSpeedPower extends Power<PowerType.MODIFY_BREAK_SPEED> {
    type: PowerType.MODIFY_BREAK_SPEED;
    modifier: {
        operation: MathOperation;
        value: number;
    };
    block_condition?: BlockCondition;
}

export interface ModifyCameraSubmersionPower extends Power<PowerType.MODIFY_CAMERA_SUBMERSION> {
    type: PowerType.MODIFY_CAMERA_SUBMERSION;
    fluid: string;
    visible: boolean;
}

export interface ModifyCraftingPower extends Power<PowerType.MODIFY_CRAFTING> {
    type: PowerType.MODIFY_CRAFTING;
    recipe: string;
    result: string;
}

export interface ModifyDamageDealtPower extends Power<PowerType.MODIFY_DAMAGE_DEALT> {
    type: PowerType.MODIFY_DAMAGE_DEALT;
    modifier: {
        operation: MathOperation;
        value: number;
    };
    condition?: EntityCondition;
    target_condition?: BiEntityCondition;
}

export interface ModifyDamageTakenPower extends Power<PowerType.MODIFY_DAMAGE_TAKEN> {
    type: PowerType.MODIFY_DAMAGE_TAKEN;
    modifier: {
        operation: MathOperation;
        value: number;
    };
    condition?: EntityCondition;
    damage_condition?: DamageCondition;
}

export interface ModifyEnchantmentLevelPower extends Power<PowerType.MODIFY_ENCHANTMENT_LEVEL> {
    type: PowerType.MODIFY_ENCHANTMENT_LEVEL;
    enchantment: string;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyExhaustionPower extends Power<PowerType.MODIFY_EXHAUSTION> {
    type: PowerType.MODIFY_EXHAUSTION;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyFallingPower extends Power<PowerType.MODIFY_FALLING> {
    type: PowerType.MODIFY_FALLING;
    modifier: {
        operation: MathOperation;
        value: number;
    };
    condition?: EntityCondition;
}

export interface ModifyFluidRenderPower extends Power<PowerType.MODIFY_FLUID_RENDER> {
    type: PowerType.MODIFY_FLUID_RENDER;
    fluid: string;
    visible: boolean;
}

export interface ModifyFoodPower extends Power<PowerType.MODIFY_FOOD> {
    type: PowerType.MODIFY_FOOD;
    modifier: {
        operation: MathOperation;
        value: number;
    };
    condition?: EntityCondition;
}

export interface ModifyGrindstonePower extends Power<PowerType.MODIFY_GRINDSTONE> {
    type: PowerType.MODIFY_GRINDSTONE;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyHarvestPower extends Power<PowerType.MODIFY_HARVEST> {
    type: PowerType.MODIFY_HARVEST;
    block_condition: BlockCondition;
    allowed: boolean;
}

export interface ModifyHealingPower extends Power<PowerType.MODIFY_HEALING> {
    type: PowerType.MODIFY_HEALING;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyInsomniaTicksPower extends Power<PowerType.MODIFY_INSOMNIA_TICKS> {
    type: PowerType.MODIFY_INSOMNIA_TICKS;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyJumpPower extends Power<PowerType.MODIFY_JUMP> {
    type: PowerType.MODIFY_JUMP;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyLavaSpeedPower extends Power<PowerType.MODIFY_LAVA_SPEED> {
    type: PowerType.MODIFY_LAVA_SPEED;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyPlayerSpawnPower extends Power<PowerType.MODIFY_PLAYER_SPAWN> {
    type: PowerType.MODIFY_PLAYER_SPAWN;
    dimension: string;
    structure?: string;
    biome?: string;
}

export interface ModifyProjectileDamagePower extends Power<PowerType.MODIFY_PROJECTILE_DAMAGE> {
    type: PowerType.MODIFY_PROJECTILE_DAMAGE;
    modifier: {
        operation: MathOperation;
        value: number;
    };
    damage_condition?: DamageCondition;
}

export interface ModifySlipperinessPower extends Power<PowerType.MODIFY_SLIPPERINESS> {
    type: PowerType.MODIFY_SLIPPERINESS;
    block_condition: BlockCondition;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyStatusEffectAmplifierPower extends Power<PowerType.MODIFY_STATUS_EFFECT_AMPLIFIER> {
    type: PowerType.MODIFY_STATUS_EFFECT_AMPLIFIER;
    effect: string;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyStatusEffectDurationPower extends Power<PowerType.MODIFY_STATUS_EFFECT_DURATION> {
    type: PowerType.MODIFY_STATUS_EFFECT_DURATION;
    effect: string;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifySwimSpeedPower extends Power<PowerType.MODIFY_SWIM_SPEED> {
    type: PowerType.MODIFY_SWIM_SPEED;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyVelocityPower extends Power<PowerType.MODIFY_VELOCITY> {
    type: PowerType.MODIFY_VELOCITY;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyXpGainPower extends Power<PowerType.MODIFY_XP_GAIN> {
    type: PowerType.MODIFY_XP_GAIN;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export type ModifyPower =
    | ModifyAirSpeedPower
    | ModifyAttributePower
    | ModifyBlockRenderPower
    | ModifyBreakSpeedPower
    | ModifyCameraSubmersionPower
    | ModifyCraftingPower
    | ModifyDamageDealtPower
    | ModifyDamageTakenPower
    | ModifyEnchantmentLevelPower
    | ModifyExhaustionPower
    | ModifyFallingPower
    | ModifyFluidRenderPower
    | ModifyFoodPower
    | ModifyGrindstonePower
    | ModifyHarvestPower
    | ModifyHealingPower
    | ModifyInsomniaTicksPower
    | ModifyJumpPower
    | ModifyLavaSpeedPower
    | ModifyPlayerSpawnPower
    | ModifyProjectileDamagePower
    | ModifySlipperinessPower
    | ModifyStatusEffectAmplifierPower
    | ModifyStatusEffectDurationPower
    | ModifySwimSpeedPower
    | ModifyVelocityPower
    | ModifyXpGainPower;
//#endregion

//#region Preventing Powers
 export enum PowerType {
    PREVENT_BEING_USED = "prevent_being_used",
    PREVENT_BLOCK_PLACE = "prevent_block_place",
    PREVENT_BLOCK_SELECTION = "prevent_block_selection",
    PREVENT_BLOCK_USE = "prevent_block_use",
    PREVENT_DEATH = "prevent_death",
    PREVENT_ELYTRA_FLIGHT = "prevent_elytra_flight",
    PREVENT_ENTITY_COLLISION = "prevent_entity_collision",
    PREVENT_ENTITY_RENDER = "prevent_entity_render",
    PREVENT_ENTITY_USE = "prevent_entity_use",
    PREVENT_FEATURE_RENDER = "prevent_feature_render",
    PREVENT_GAME_EVENT = "prevent_game_event",
    PREVENT_ITEM_PICKUP = "prevent_item_pickup",
    PREVENT_ITEM_USE = "prevent_item_use",
    PREVENT_SLEEP = "prevent_sleep",
    PREVENT_SPRINTING = "prevent_sprinting"
}

export interface PreventBeingUsedPower extends Power<PowerType.PREVENT_BEING_USED> {
    type: PowerType.PREVENT_BEING_USED;
    entity_condition: EntityCondition;
}

export interface PreventBlockPlacePower extends Power<PowerType.PREVENT_BLOCK_PLACE> {
    type: PowerType.PREVENT_BLOCK_PLACE;
    block_condition: BlockCondition;
}

export interface PreventBlockSelectionPower extends Power<PowerType.PREVENT_BLOCK_SELECTION> {
    type: PowerType.PREVENT_BLOCK_SELECTION;
    block_condition: BlockCondition;
}

export interface PreventBlockUsePower extends Power<PowerType.PREVENT_BLOCK_USE> {
    type: PowerType.PREVENT_BLOCK_USE;
    block_condition: BlockCondition;
}

export interface PreventDeathPower extends Power<PowerType.PREVENT_DEATH> {
    type: PowerType.PREVENT_DEATH;
    damage_condition: DamageCondition;
}

export interface PreventElytraFlightPower extends Power<PowerType.PREVENT_ELYTRA_FLIGHT> {
    type: PowerType.PREVENT_ELYTRA_FLIGHT;
}

export interface PreventEntityCollisionPower extends Power<PowerType.PREVENT_ENTITY_COLLISION> {
    type: PowerType.PREVENT_ENTITY_COLLISION;
    entity_condition: EntityCondition;
}

export interface PreventEntityRenderPower extends Power<PowerType.PREVENT_ENTITY_RENDER> {
    type: PowerType.PREVENT_ENTITY_RENDER;
    entity_condition: EntityCondition;
}

export interface PreventEntityUsePower extends Power<PowerType.PREVENT_ENTITY_USE> {
    type: PowerType.PREVENT_ENTITY_USE;
    entity_condition: EntityCondition;
}

export interface PreventFeatureRenderPower extends Power<PowerType.PREVENT_FEATURE_RENDER> {
    type: PowerType.PREVENT_FEATURE_RENDER;
    feature: string;
}

export interface PreventGameEventPower extends Power<PowerType.PREVENT_GAME_EVENT> {
    type: PowerType.PREVENT_GAME_EVENT;
    event: string;
}

export interface PreventItemPickupPower extends Power<PowerType.PREVENT_ITEM_PICKUP> {
    type: PowerType.PREVENT_ITEM_PICKUP;
    item_condition: ItemCondition;
}

export interface PreventItemUsePower extends Power<PowerType.PREVENT_ITEM_USE> {
    type: PowerType.PREVENT_ITEM_USE;
    item_condition: ItemCondition;
}

export interface PreventSleepPower extends Power<PowerType.PREVENT_SLEEP> {
    type: PowerType.PREVENT_SLEEP;
}

export interface PreventSprintingPower extends Power<PowerType.PREVENT_SPRINTING> {
    type: PowerType.PREVENT_SPRINTING;
}

export type PreventPower =
    | PreventBeingUsedPower
    | PreventBlockPlacePower
    | PreventBlockSelectionPower
    | PreventBlockUsePower
    | PreventDeathPower
    | PreventElytraFlightPower
    | PreventEntityCollisionPower
    | PreventEntityRenderPower
    | PreventEntityUsePower
    | PreventFeatureRenderPower
    | PreventGameEventPower
    | PreventItemPickupPower
    | PreventItemUsePower
    | PreventSleepPower
    | PreventSprintingPower;
//#endregion

export type AnyPower = RegularPower | ActionPower | ModifyPower | PreventPower;

// Mapping type: tuple union of [PowerType, Interface]
export type TypesToInterfaceMap = 
    [PowerType.ATTRIBUTE_MODIFY_TRANSFER, AttributeModifyTransferPower] |
    [PowerType.ATTRIBUTE, AttributePower] |
    [PowerType.BURN, BurnPower] |
    [PowerType.CLIMBING, ClimbingPower] |
    [PowerType.CONDITIONED_ATTRIBUTE, ConditionedAttributePower] |
    [PowerType.CONDITIONED_RESTRICT_ARMOR, ConditionedRestrictArmorPower] |
    [PowerType.COOLDOWN, CooldownPower] |
    [PowerType.CREATIVE_FLIGHT, CreativeFlightPower] |
    [PowerType.DAMAGE_OVER_TIME, DamageOverTimePower] |
    [PowerType.DISABLE_REGEN, DisableRegenPower] |
    [PowerType.EDIBLE_ITEM, EdibleItemPower] |
    [PowerType.EFFECT_IMMUNITY, EffectImmunityPower] |
    [PowerType.ELYTRA_FLIGHT, ElytraFlightPower] |
    [PowerType.ENTITY_GLOW, EntityGlowPower] |
    [PowerType.ENTITY_GROUP, EntityGroupPower] |
    [PowerType.ENTITY_SET, EntitySetPower] |
    [PowerType.EXHAUST, ExhaustPower] |
    [PowerType.FIRE_IMMUNITY, FireImmunityPower] |
    [PowerType.FIRE_PROJECTILE, FireProjectilePower] |
    [PowerType.FREEZE, FreezePower] |
    [PowerType.GAME_EVENT_LISTENER, GameEventListenerPower] |
    [PowerType.GROUNDED, GroundedPower] |
    [PowerType.IGNORE_WATER, IgnoreWaterPower] |
    [PowerType.INVENTORY, InventoryPower] |
    [PowerType.INVISIBILITY, InvisibilityPower] |
    [PowerType.INVULNERABILITY, InvulnerabilityPower] |
    [PowerType.ITEM_ON_ITEM, ItemOnItemPower] |
    [PowerType.KEEP_INVENTORY, KeepInventoryPower] |
    [PowerType.LAUNCH, LaunchPower] |
    [PowerType.LAVA_VISION, LavaVisionPower] |
    [PowerType.MODEL_COLOR, ModelColorPower] |
    [PowerType.MULTIPLE, MultiplePower] |
    [PowerType.NIGHT_VISION, NightVisionPower] |
    [PowerType.OVERLAY, OverlayPower] |
    [PowerType.PARTICLE, ParticlePower] |
    [PowerType.PHASING, PhasingPower] |
    [PowerType.RECIPE, RecipePower] |
    [PowerType.REPLACE_LOOT_TABLE, ReplaceLootTablePower] |
    [PowerType.RESOURCE, ResourcePower] |
    [PowerType.RESTRICT_ARMOR, RestrictArmorPower] |
    [PowerType.SELF_GLOW, SelfGlowPower] |
    [PowerType.SHADER, ShaderPower] |
    [PowerType.SHAKING, ShakingPower] |
    [PowerType.SIMPLE, SimplePower] |
    [PowerType.STACKING_STATUS_EFFECT, StackingStatusEffectPower] |
    [PowerType.STARTING_EQUIPMENT, StartingEquipmentPower] |
    [PowerType.STATUS_BAR_TEXTURE, StatusBarTexturePower] |
    [PowerType.SWIMMING, SwimmingPower] |
    [PowerType.TOGGLE_NIGHT_VISION, ToggleNightVisionPower] |
    [PowerType.TOGGLE, TogglePower] |
    [PowerType.TOOLTIP, TooltipPower] |
    [PowerType.WALK_ON_FLUID, WalkOnFluidPower] |
    [PowerType.ACTION_ON_BEING_USED, ActionOnBeingUsedPower] |
    [PowerType.ACTION_ON_BLOCK_BREAK, ActionOnBlockBreakPower] |
    [PowerType.ACTION_ON_BLOCK_PLACE, ActionOnBlockPlacePower] |
    [PowerType.ACTION_ON_BLOCK_USE, ActionOnBlockUsePower] |
    [PowerType.ACTION_ON_CALLBACK, ActionOnCallbackPower] |
    [PowerType.ACTION_ON_DEATH, ActionOnDeathPower] |
    [PowerType.ACTION_ON_ENTITY_USE, ActionOnEntityUsePower] |
    [PowerType.ACTION_ON_HIT, ActionOnHitPower] |
    [PowerType.ACTION_ON_ITEM_PICKUP, ActionOnItemPickupPower] |
    [PowerType.ACTION_ON_ITEM_USE, ActionOnItemUsePower] |
    [PowerType.ACTION_ON_LAND, ActionOnLandPower] |
    [PowerType.ACTION_ON_WAKE_UP, ActionOnWakeUpPower] |
    [PowerType.ACTION_OVER_TIME, ActionOverTimePower] |
    [PowerType.ACTION_WHEN_DAMAGE_TAKEN, ActionWhenDamageTakenPower] |
    [PowerType.ACTION_WHEN_HIT, ActionWhenHitPower] |
    [PowerType.ACTIVE_SELF, ActiveSelfPower] |
    [PowerType.ATTACKER_ACTION_WHEN_HIT, AttackerActionWhenHitPower] |
    [PowerType.SELF_ACTION_ON_HIT, SelfActionOnHitPower] |
    [PowerType.SELF_ACTION_ON_KILL, SelfActionOnKillPower] |
    [PowerType.SELF_ACTION_WHEN_HIT, SelfActionWhenHitPower] |
    [PowerType.TARGET_ACTION_ON_HIT, TargetActionOnHitPower] |
    [PowerType.MODIFY_AIR_SPEED, ModifyAirSpeedPower] |
    [PowerType.MODIFY_ATTRIBUTE, ModifyAttributePower] |
    [PowerType.MODIFY_BLOCK_RENDER, ModifyBlockRenderPower] |
    [PowerType.MODIFY_BREAK_SPEED, ModifyBreakSpeedPower] |
    [PowerType.MODIFY_CAMERA_SUBMERSION, ModifyCameraSubmersionPower] |
    [PowerType.MODIFY_CRAFTING, ModifyCraftingPower] |
    [PowerType.MODIFY_DAMAGE_DEALT, ModifyDamageDealtPower] |
    [PowerType.MODIFY_DAMAGE_TAKEN, ModifyDamageTakenPower] |
    [PowerType.MODIFY_ENCHANTMENT_LEVEL, ModifyEnchantmentLevelPower] |
    [PowerType.MODIFY_EXHAUSTION, ModifyExhaustionPower] |
    [PowerType.MODIFY_FALLING, ModifyFallingPower] |
    [PowerType.MODIFY_FLUID_RENDER, ModifyFluidRenderPower] |
    [PowerType.MODIFY_FOOD, ModifyFoodPower] |
    [PowerType.MODIFY_GRINDSTONE, ModifyGrindstonePower] |
    [PowerType.MODIFY_HARVEST, ModifyHarvestPower] |
    [PowerType.MODIFY_HEALING, ModifyHealingPower] |
    [PowerType.MODIFY_INSOMNIA_TICKS, ModifyInsomniaTicksPower] |
    [PowerType.MODIFY_JUMP, ModifyJumpPower] |
    [PowerType.MODIFY_LAVA_SPEED, ModifyLavaSpeedPower] |
    [PowerType.MODIFY_PLAYER_SPAWN, ModifyPlayerSpawnPower] |
    [PowerType.MODIFY_PROJECTILE_DAMAGE, ModifyProjectileDamagePower] |
    [PowerType.MODIFY_SLIPPERINESS, ModifySlipperinessPower] |
    [PowerType.MODIFY_STATUS_EFFECT_AMPLIFIER, ModifyStatusEffectAmplifierPower] |
    [PowerType.MODIFY_STATUS_EFFECT_DURATION, ModifyStatusEffectDurationPower] |
    [PowerType.MODIFY_SWIM_SPEED, ModifySwimSpeedPower] |
    [PowerType.MODIFY_VELOCITY, ModifyVelocityPower] |
    [PowerType.MODIFY_XP_GAIN, ModifyXpGainPower] |
    [PowerType.PREVENT_BEING_USED, PreventBeingUsedPower] |
    [PowerType.PREVENT_BLOCK_PLACE, PreventBlockPlacePower] |
    [PowerType.PREVENT_BLOCK_SELECTION, PreventBlockSelectionPower] |
    [PowerType.PREVENT_BLOCK_USE, PreventBlockUsePower] |
    [PowerType.PREVENT_DEATH, PreventDeathPower] |
    [PowerType.PREVENT_ELYTRA_FLIGHT, PreventElytraFlightPower] |
    [PowerType.PREVENT_ENTITY_COLLISION, PreventEntityCollisionPower] |
    [PowerType.PREVENT_ENTITY_RENDER, PreventEntityRenderPower] |
    [PowerType.PREVENT_ENTITY_USE, PreventEntityUsePower] |
    [PowerType.PREVENT_FEATURE_RENDER, PreventFeatureRenderPower] |
    [PowerType.PREVENT_GAME_EVENT, PreventGameEventPower] |
    [PowerType.PREVENT_ITEM_PICKUP, PreventItemPickupPower] |
    [PowerType.PREVENT_ITEM_USE, PreventItemUsePower] |
    [PowerType.PREVENT_SLEEP, PreventSleepPower] |
    [PowerType.PREVENT_SPRINTING, PreventSprintingPower];

// Utility type to get the interface for a given PowerType
export type PowerTypeToInterface<T extends PowerType> =
    Extract<TypesToInterfaceMap, [T, any]> extends [T, infer I] ? I : never;

// Function that takes a Power with unknown type (but with type set) and returns it as the correct interface
export function castPower<T extends PowerType>(power: Power & { type: T }): PowerTypeToInterface<T> {
    return power as PowerTypeToInterface<T>;
}