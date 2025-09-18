import { EntityAction } from "./Action";
import { Badge } from "./Badge";
import { EntityGroup, MathOperation } from "./Common";
import { BiEntityCondition, Condition, Condition, ItemCondition } from "./Condition";

export enum PowerType {
    ACTIVE_SELF = "active_self",
    ACTIVE_TARGET = "active_target",
    CONDITIONED_ATTRIBUTE = "conditioned_attribute",
    DAMAGE_PROTECTION = "damage_protection",
    EFFECT_IMMUNITY = "effect_immunity",
    ELYTRA = "elytra",
    ENTITY_GROUP = "entity_group",
    INVULNERABILITY = "invulnerability",
    MODIFY_BREEDING = "modify_breeding",
    MODIFY_DAMAGE_DEALT = "modify_damage_dealt",
    MODIFY_DAMAGE_TAKEN = "modify_damage_taken",
    MODIFY_EXHAUSTION = "modify_exhaustion",
    MODIFY_FALL_DAMAGE = "modify_fall_damage",
    MODIFY_FOOD = "modify_food",
    MODIFY_JUMP = "modify_jump",
    MODIFY_PROJECTILE_DAMAGE = "modify_projectile_damage",
    MODIFY_SWIM_SPEED = "modify_swim_speed",
    MODIFY_XP_GAIN = "modify_xp_gain",
    MULTIPLE = "multiple",
    PARTICLE = "particle",
    PREVENT_BLOCK_SELECTION = "prevent_block_selection",
    PREVENT_ENTITY_REMOTE_USE = "prevent_entity_remote_use",
    PREVENT_ENTITY_USE = "prevent_entity_use",
    PREVENT_ITEM_USE = "prevent_item_use",
    RESTRICT_ARMOR = "restrict_armor",
    RESTRICT_INVENTORY = "restrict_inventory",
    SELF_GLOW = "self_glow",
    SHIELD = "shield",
    SHOW_IN_TOOLTIP = "show_in_tooltip",
    TARGET = "target",
    TARGET_ACTION_ON_HIT = "target_action_on_hit",
    TARGET_ACTION_WHEN_HIT = "target_action_when_hit",
    TOGGLE = "toggle",
    WALK_ON_FLUID = "walk_on_fluid",
    ATTRIBUTE = "attribute",
}

export interface Power {
    type: string;
    name?: string;
    description?: string;
    hidden?: boolean;
}

export interface ActiveSelfPower extends Power {
    type: PowerType.ACTIVE_SELF;
    entity_action: EntityAction;
    cooldown: number;
    key: {
        key: string;
    };
}

export interface ActiveTargetPower extends Power {
    type: PowerType.ACTIVE_TARGET;
    entity_action: EntityAction;
    target_condition: BiEntityCondition;
    cooldown: number;
    key: {
        key: string;
    };
}

export interface AttributePower extends Power {
    type: PowerType.ATTRIBUTE;
    modifier: {
        attribute: string;
        operation: "addition" | "multiply_base" | "multiply_total";
        value: number;
    };
}

export interface ConditionedAttributePower extends Power {
    type: PowerType.CONDITIONED_ATTRIBUTE;
    modifier: AttributePower["modifier"];
    condition: Condition;
}

export interface DamageProtectionPower extends Power {
    type: PowerType.DAMAGE_PROTECTION;
    damage_condition: {
        type: string;
    };
    protection: number;
}

export interface EffectImmunityPower extends Power {
    type: PowerType.EFFECT_IMMUNITY;
    effect: string;
}

export interface ElytraPower extends Power {
    type: PowerType.ELYTRA;
    texture_location: string;
    render_elytra: boolean;
}

export interface EntityGroupPower extends Power {
    type: PowerType.ENTITY_GROUP;
    group: EntityGroup;
}

export interface InvulnerabilityPower extends Power {
    type: PowerType.INVULNERABILITY;
    damage_condition: {
        type: string;
    };
}

export interface ModifyBreedingPower extends Power {
    type: PowerType.MODIFY_BREEDING;
    condition?: Condition;
    item_condition?: ItemCondition;
    result?: string;
}

export interface ModifyDamageDealtPower extends Power {
    type: PowerType.MODIFY_DAMAGE_DEALT;
    condition?: Condition;
    modifier?: {
        operation: MathOperation;
        value: number;
    };
    target_condition?: BiEntityCondition;
}

export interface ModifyDamageTakenPower extends Power {
    type: PowerType.MODIFY_DAMAGE_TAKEN;
    condition?: Condition;
    modifier?: {
        operation: MathOperation;
        value: number;
    };
    damage_condition?: {
        type: string;
    };
}

export interface ModifyExhaustionPower extends Power {
    type: PowerType.MODIFY_EXHAUSTION;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyFallDamagePower extends Power {
    type: PowerType.MODIFY_FALL_DAMAGE;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyFoodPower extends Power {
    type: PowerType.MODIFY_FOOD;
    entity_action: EntityAction;
    condition: Condition;
}

export interface ModifyJumpPower extends Power {
    type: PowerType.MODIFY_JUMP;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyProjectileDamagePower extends Power {
    type: PowerType.MODIFY_PROJECTILE_DAMAGE;
    modifier: {
        operation: MathOperation;
        value: number;
    };
    damage_condition?: {
        type: string;
    };
}

export interface ModifySwimSpeedPower extends Power {
    type: PowerType.MODIFY_SWIM_SPEED;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyXpGainPower extends Power {
    type: PowerType.MODIFY_XP_GAIN;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface MultiplePower extends Power {
    type: PowerType.MULTIPLE;
    powers: string[];
}

export interface ParticlePower extends Power {
    type: PowerType.PARTICLE;
    particle: string;
    count: number;
    speed: number;
    spread: [number, number, number];
    condition: Condition;
}

export interface PreventBlockSelectionPower extends Power {
    type: PowerType.PREVENT_BLOCK_SELECTION;
    block_condition: BlockCondition;
}

export interface PreventEntityRemoteUsePower extends Power {
    type: PowerType.PREVENT_ENTITY_REMOTE_USE;
    entity_condition: Condition;
}

export interface PreventEntityUsePower extends Power {
    type: PowerType.PREVENT_ENTITY_USE;
    entity_condition: Condition;
}

export interface PreventItemUsePower extends Power {
    type: PowerType.PREVENT_ITEM_USE;
    item_condition: ItemCondition;
}

export interface RestrictArmorPower extends Power {
    type: PowerType.RESTRICT_ARMOR;
    item_condition: ItemCondition;
}

export interface RestrictInventoryPower extends Power {
    type: PowerType.RESTRICT_INVENTORY;
    item_condition: ItemCondition;
}

export interface SelfGlowPower extends Power {
    type: PowerType.SELF_GLOW;
    condition: Condition;
    red: number;
    green: number;
    blue: number;
}

export interface ShieldPower extends Power {
    type: PowerType.SHIELD;
    texture_location: string;
    draw_condition: Condition;
}

export interface ShowInTooltipPower extends Power {
    type: PowerType.SHOW_IN_TOOLTIP;
}

export interface TargetPower extends Power {
    type: PowerType.TARGET;
    condition: BiEntityCondition;
    action: EntityAction;
}

export interface TargetActionOnHitPower extends Power {
    type: PowerType.TARGET_ACTION_ON_HIT;
    entity_action: EntityAction;
    cooldown: number;
    hud_render: {
        should_render: boolean;
        sprite_location?: string;
        bar_index?: number;
    };
}

export interface TargetActionWhenHitPower extends Power {
    type: PowerType.TARGET_ACTION_WHEN_HIT;
    entity_action: EntityAction;
    cooldown: number;
    damage_condition: {
        type: string;
    };
}

export interface TogglePower extends Power {
    type: PowerType.TOGGLE;
    active_by_default: boolean;
    key: {
        key: string;
    };
}

export interface WalkOnFluidPower extends Power {
    type: PowerType.WALK_ON_FLUID;
    fluid: string;
    condition: Condition;
}

export type OriginPower =
    | ActiveSelfPower
    | ActiveTargetPower
    | AttributePower
    | ConditionedAttributePower
    | DamageProtectionPower
    | EffectImmunityPower
    | ElytraPower
    | EntityGroupPower
    | InvulnerabilityPower
    | ModifyBreedingPower
    | ModifyDamageDealtPower
    | ModifyDamageTakenPower
    | ModifyExhaustionPower
    | ModifyFallDamagePower
    | ModifyFoodPower
    | ModifyJumpPower
    | ModifyProjectileDamagePower
    | ModifySwimSpeedPower
    | ModifyXpGainPower
    | MultiplePower
    | ParticlePower
    | PreventBlockSelectionPower
    | PreventEntityRemoteUsePower
    | PreventEntityUsePower
    | PreventItemUsePower
    | RestrictArmorPower
    | RestrictInventoryPower
    | SelfGlowPower
    | ShieldPower
    | ShowInTooltipPower
    | TargetPower
    | TargetActionOnHitPower
    | TargetActionWhenHitPower
    | TogglePower
    | WalkOnFluidPower;