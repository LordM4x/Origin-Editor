import { EquipmentSlot, MathOperation, PositionType, Target } from "./Common";
import { AnyCondition } from "./Condition";

export interface Action<T extends string> {
    type: T;
}

//#region Bi-entity Actions
export enum BiEntityActionType {
    ADD_TO_SET = "add_to_set",
    ADD_VELOCITY = "add_velocity",
    DAMAGE = "damage",
    MOUNT = "mount",
    REMOVE_FROM_SET = "remove_from_set",
    SET_IN_LOVE = "set_in_love",
    TAME = "tame",
    ACTOR_ACTION = "actor_action",
    INVERT = "invert",
    TARGET_ACTION = "target_action"
}

export interface AddToSetBiEntityAction extends Action<BiEntityActionType.ADD_TO_SET> {
    type: BiEntityActionType.ADD_TO_SET;
    set: string;
}

export interface AddVelocityBiEntityAction extends Action<BiEntityActionType.ADD_VELOCITY> {
    type: BiEntityActionType.ADD_VELOCITY;
    x: number;
    y: number;
    z: number;
}

export interface DamageBiEntityAction extends Action<BiEntityActionType.DAMAGE> {
    type: BiEntityActionType.DAMAGE;
    amount: number;
    source?: string;
}

export interface MountBiEntityAction extends Action<BiEntityActionType.MOUNT> {
    type: BiEntityActionType.MOUNT;
}

export interface RemoveFromSetBiEntityAction extends Action<BiEntityActionType.REMOVE_FROM_SET> {
    type: BiEntityActionType.REMOVE_FROM_SET;
    set: string;
}

export interface SetInLoveBiEntityAction extends Action<BiEntityActionType.SET_IN_LOVE> {
    type: BiEntityActionType.SET_IN_LOVE;
    duration: number;
}

export interface TameBiEntityAction extends Action<BiEntityActionType.TAME> {
    type: BiEntityActionType.TAME;
}

// Bi-Entity Meta Actions
export interface ActorActionBiEntityAction extends Action<BiEntityActionType.ACTOR_ACTION> {
    type: BiEntityActionType.ACTOR_ACTION;
    action: EntityAction;
}

export interface InvertBiEntityAction extends Action<BiEntityActionType.INVERT> {
    type: BiEntityActionType.INVERT;
    action: BiEntityAction;
}

export interface TargetActionBiEntityAction extends Action<BiEntityActionType.TARGET_ACTION> {
    type: BiEntityActionType.TARGET_ACTION;
    action: EntityAction;
}

export type BiEntityAction =
    | AddToSetBiEntityAction
    | AddVelocityBiEntityAction
    | DamageBiEntityAction
    | MountBiEntityAction
    | RemoveFromSetBiEntityAction
    | SetInLoveBiEntityAction
    | TameBiEntityAction
    | ActorActionBiEntityAction
    | InvertBiEntityAction
    | TargetActionBiEntityAction;
//#endregion

//#region Entity Actions
export enum EntityActionType {
    ACTION_ON_SET = "action_on_set",
    ADD_VELOCITY = "add_velocity",
    ADD_XP = "add_xp",
    APPLY_EFFECT = "apply_effect",
    AREA_OF_EFFECT = "area_of_effect",
    BLOCK_ACTION_AT = "block_action_at",
    CHANGE_RESOURCE = "change_resource",
    CLEAR_EFFECT = "clear_effect",
    CRAFTING_TABLE = "crafting_table",
    DAMAGE = "damage",
    DISMOUNT = "dismount",
    DROP_INVENTORY = "drop_inventory",
    EMIT_GAME_EVENT = "emit_game_event",
    ENDER_CHEST = "ender_chest",
    EQUIPPED_ITEM_ACTION = "equipped_item_action",
    EXECUTE_COMMAND = "execute_command",
    EXHAUST = "exhaust",
    EXPLODE = "explode",
    EXTINGUISH = "extinguish",
    FEED = "feed",
    FIRE_PROJECTILE = "fire_projectile",
    GAIN_AIR = "gain_air",
    GIVE = "give",
    GRANT_ADVANCEMENT = "grant_advancement",
    GRANT_POWER = "grant_power",
    HEAL = "heal",
    MODIFY_DEATH_TICKS = "modify_death_ticks",
    MODIFY_INVENTORY = "modify_inventory",
    MODIFY_RESOURCE = "modify_resource",
    MODIFY_STAT = "modify_stat",
    PASSENGER_ACTION = "passenger_action",
    PLAY_SOUND = "play_sound",
    RANDOM_TELEPORT = "random_teleport",
    RAYCAST = "raycast",
    REMOVE_POWER = "remove_power",
    REPLACE_INVENTORY = "replace_inventory",
    REVOKE_ADVANCEMENT = "revoke_advancement",
    REVOKE_ALL_POWERS = "revoke_all_powers",
    REVOKE_POWER = "revoke_power",
    RIDING_ACTION = "riding_action",
    SELECTOR_ACTION = "selector_action",
    SET_FALL_DISTANCE = "set_fall_distance",
    SET_ON_FIRE = "set_on_fire",
    SPAWN_EFFECT_CLOUD = "spawn_effect_cloud",
    SPAWN_ENTITY = "spawn_entity",
    SPAWN_PARTICLES = "spawn_particles",
    SWING_HAND = "swing_hand",
    TOGGLE = "toggle",
    TRIGGER_COOLDOWN = "trigger_cooldown"
}

export interface ActionOnSetEntityAction extends Action<EntityActionType.ACTION_ON_SET> {
    type: EntityActionType.ACTION_ON_SET;
    set: string;
    action: EntityAction;
}

export interface AddVelocityEntityAction extends Action<EntityActionType.ADD_VELOCITY> {
    type: EntityActionType.ADD_VELOCITY;
    x: number;
    y: number;
    z: number;
}

export interface AddXpEntityAction extends Action<EntityActionType.ADD_XP> {
    type: EntityActionType.ADD_XP;
    levels?: number;
    points?: number;
}

export interface ApplyEffectEntityAction extends Action<EntityActionType.APPLY_EFFECT> {
    type: EntityActionType.APPLY_EFFECT;
    effect: string;
    duration: number;
    amplifier?: number;
}

export interface AreaOfEffectEntityAction extends Action<EntityActionType.AREA_OF_EFFECT> {
    type: EntityActionType.AREA_OF_EFFECT;
    radius: number;
    action: EntityAction;
}

export interface BlockActionAtEntityAction extends Action<EntityActionType.BLOCK_ACTION_AT> {
    type: EntityActionType.BLOCK_ACTION_AT;
    block_action: BlockAction;
    offset?: {x: number, y: number, z: number};
}

export interface ChangeResourceEntityAction extends Action<EntityActionType.CHANGE_RESOURCE> {
    type: EntityActionType.CHANGE_RESOURCE;
    resource: string;
    change: number;
}

export interface ClearEffectEntityAction extends Action<EntityActionType.CLEAR_EFFECT> {
    type: EntityActionType.CLEAR_EFFECT;
    effect?: string;
}

export interface CraftingTableEntityAction extends Action<EntityActionType.CRAFTING_TABLE> {
    type: EntityActionType.CRAFTING_TABLE;
}

export interface DamageEntityAction extends Action<EntityActionType.DAMAGE> {
    type: EntityActionType.DAMAGE;
    amount: number;
    source?: string;
}

export interface DismountEntityAction extends Action<EntityActionType.DISMOUNT> {
    type: EntityActionType.DISMOUNT;
}

export interface DropInventoryEntityAction extends Action<EntityActionType.DROP_INVENTORY> {
    type: EntityActionType.DROP_INVENTORY;
}

export interface EmitGameEventEntityAction extends Action<EntityActionType.EMIT_GAME_EVENT> {
    type: EntityActionType.EMIT_GAME_EVENT;
    event: string;
}

export interface EnderChestEntityAction extends Action<EntityActionType.ENDER_CHEST> {
    type: EntityActionType.ENDER_CHEST;
}

export interface EquippedItemActionEntityAction extends Action<EntityActionType.EQUIPPED_ITEM_ACTION> {
    type: EntityActionType.EQUIPPED_ITEM_ACTION;
    equipment_slot: EquipmentSlot;
    action: ItemAction;
}

export interface ExecuteCommandEntityAction extends Action<EntityActionType.EXECUTE_COMMAND> {
    type: EntityActionType.EXECUTE_COMMAND;
    command: string;
    permission_level?: number;
}

export interface ExhaustEntityAction extends Action<EntityActionType.EXHAUST> {
    type: EntityActionType.EXHAUST;
    amount: number;
}

export interface ExplodeEntityAction extends Action<EntityActionType.EXPLODE> {
    type: EntityActionType.EXPLODE;
    power: number;
    destruction_type: "break" | "destroy";
    damage_self: boolean;
    create_fire: boolean;
}

export interface ExtinguishEntityAction extends Action<EntityActionType.EXTINGUISH> {
    type: EntityActionType.EXTINGUISH;
}

export interface FeedEntityAction extends Action<EntityActionType.FEED> {
    type: EntityActionType.FEED;
    food: number;
    saturation: number;
}

export interface FireProjectileEntityAction extends Action<EntityActionType.FIRE_PROJECTILE> {
    type: EntityActionType.FIRE_PROJECTILE;
    entity_type: string;
    tag?: string;
    speed: number;
    divergence: number;
}

export interface GainAirEntityAction extends Action<EntityActionType.GAIN_AIR> {
    type: EntityActionType.GAIN_AIR;
    amount: number;
}

export interface GiveEntityAction extends Action<EntityActionType.GIVE> {
    type: EntityActionType.GIVE;
    item: string;
    count?: number;
}

export interface GrantAdvancementEntityAction extends Action<EntityActionType.GRANT_ADVANCEMENT> {
    type: EntityActionType.GRANT_ADVANCEMENT;
    advancement: string;
}

export interface GrantPowerEntityAction extends Action<EntityActionType.GRANT_POWER> {
    type: EntityActionType.GRANT_POWER;
    power: string;
}

export interface HealEntityAction extends Action<EntityActionType.HEAL> {
    type: EntityActionType.HEAL;
    amount: number;
}

export interface ModifyDeathTicksEntityAction extends Action<EntityActionType.MODIFY_DEATH_TICKS> {
    type: EntityActionType.MODIFY_DEATH_TICKS;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyInventoryEntityAction extends Action<EntityActionType.MODIFY_INVENTORY> {
    type: EntityActionType.MODIFY_INVENTORY;
    action: "add" | "remove" | "replace";
    item?: string;
    slot?: EquipmentSlot;
    amount?: number;
}

export interface ModifyResourceEntityAction extends Action<EntityActionType.MODIFY_RESOURCE> {
    type: EntityActionType.MODIFY_RESOURCE;
    resource: string;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface ModifyStatEntityAction extends Action<EntityActionType.MODIFY_STAT> {
    type: EntityActionType.MODIFY_STAT;
    stat: string;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface PassengerActionEntityAction extends Action<EntityActionType.PASSENGER_ACTION> {
    type: EntityActionType.PASSENGER_ACTION;
    action: EntityAction;
}

export interface PlaySoundEntityAction extends Action<EntityActionType.PLAY_SOUND> {
    type: EntityActionType.PLAY_SOUND;
    sound: string;
    volume?: number;
    pitch?: number;
}

export interface RandomTeleportEntityAction extends Action<EntityActionType.RANDOM_TELEPORT> {
    type: EntityActionType.RANDOM_TELEPORT;
    min_radius: number;
    max_radius: number;
    avoid_fluids?: boolean;
}

export interface RaycastEntityAction extends Action<EntityActionType.RAYCAST> {
    type: EntityActionType.RAYCAST;
    distance: number;
    action: EntityAction;
}

export interface RemovePowerEntityAction extends Action<EntityActionType.REMOVE_POWER> {
    type: EntityActionType.REMOVE_POWER;
    power: string;
}

export interface ReplaceInventoryEntityAction extends Action<EntityActionType.REPLACE_INVENTORY> {
    type: EntityActionType.REPLACE_INVENTORY;
    item: string;
    count?: number;
}

export interface RevokeAdvancementEntityAction extends Action<EntityActionType.REVOKE_ADVANCEMENT> {
    type: EntityActionType.REVOKE_ADVANCEMENT;
    advancement: string;
}

export interface RevokeAllPowersEntityAction extends Action<EntityActionType.REVOKE_ALL_POWERS> {
    type: EntityActionType.REVOKE_ALL_POWERS;
}

export interface RevokePowerEntityAction extends Action<EntityActionType.REVOKE_POWER> {
    type: EntityActionType.REVOKE_POWER;
    power: string;
}

export interface RidingActionEntityAction extends Action<EntityActionType.RIDING_ACTION> {
    type: EntityActionType.RIDING_ACTION;
    action: EntityAction;
}

export interface SelectorActionEntityAction extends Action<EntityActionType.SELECTOR_ACTION> {
    type: EntityActionType.SELECTOR_ACTION;
    target: Target;
    action: EntityAction;
}

export interface SetFallDistanceEntityAction extends Action<EntityActionType.SET_FALL_DISTANCE> {
    type: EntityActionType.SET_FALL_DISTANCE;
    value: number;
}

export interface SetOnFireEntityAction extends Action<EntityActionType.SET_ON_FIRE> {
    type: EntityActionType.SET_ON_FIRE;
    duration: number;
}

export interface SpawnEffectCloudEntityAction extends Action<EntityActionType.SPAWN_EFFECT_CLOUD> {
    type: EntityActionType.SPAWN_EFFECT_CLOUD;
    effect: string;
    duration: number;
    radius: number;
    color?: number;
}

export interface SpawnEntityEntityAction extends Action<EntityActionType.SPAWN_ENTITY> {
    type: EntityActionType.SPAWN_ENTITY;
    entity_type: string;
    tag?: string;
    position?: {
        type: PositionType;
        offset?: {x: number, y: number, z: number};
    };
}

export interface SpawnParticlesEntityAction extends Action<EntityActionType.SPAWN_PARTICLES> {
    type: EntityActionType.SPAWN_PARTICLES;
    particle: string;
    count: number;
    speed: number;
    spread: {x: number, y: number, z: number};
}

export interface SwingHandEntityAction extends Action<EntityActionType.SWING_HAND> {
    type: EntityActionType.SWING_HAND;
    hand: "mainhand" | "offhand";
}

export interface ToggleEntityAction extends Action<EntityActionType.TOGGLE> {
    type: EntityActionType.TOGGLE;
    power: string;
}

export interface TriggerCooldownEntityAction extends Action<EntityActionType.TRIGGER_COOLDOWN> {
    type: EntityActionType.TRIGGER_COOLDOWN;
    power: string;
}

export type EntityAction =
    | ActionOnSetEntityAction
    | AddVelocityEntityAction
    | AddXpEntityAction
    | ApplyEffectEntityAction
    | AreaOfEffectEntityAction
    | BlockActionAtEntityAction
    | ChangeResourceEntityAction
    | ClearEffectEntityAction
    | CraftingTableEntityAction
    | DamageEntityAction
    | DismountEntityAction
    | DropInventoryEntityAction
    | EmitGameEventEntityAction
    | EnderChestEntityAction
    | EquippedItemActionEntityAction
    | ExecuteCommandEntityAction
    | ExhaustEntityAction
    | ExplodeEntityAction
    | ExtinguishEntityAction
    | FeedEntityAction
    | FireProjectileEntityAction
    | GainAirEntityAction
    | GiveEntityAction
    | GrantAdvancementEntityAction
    | GrantPowerEntityAction
    | HealEntityAction
    | ModifyDeathTicksEntityAction
    | ModifyInventoryEntityAction
    | ModifyResourceEntityAction
    | ModifyStatEntityAction
    | PassengerActionEntityAction
    | PlaySoundEntityAction
    | RandomTeleportEntityAction
    | RaycastEntityAction
    | RemovePowerEntityAction
    | ReplaceInventoryEntityAction
    | RevokeAdvancementEntityAction
    | RevokeAllPowersEntityAction
    | RevokePowerEntityAction
    | RidingActionEntityAction
    | SelectorActionEntityAction
    | SetFallDistanceEntityAction
    | SetOnFireEntityAction
    | SpawnEffectCloudEntityAction
    | SpawnEntityEntityAction
    | SpawnParticlesEntityAction
    | SwingHandEntityAction
    | ToggleEntityAction
    | TriggerCooldownEntityAction;
//#endregion

//#region Block Actions
export enum BlockActionType {
    ADD_BLOCK = "add_block",
    BONEMEAL = "bonemeal",
    EXECUTE_COMMAND = "execute_command",
    EXPLODE = "explode",
    MODIFY_BLOCK_STATE = "modify_block_state",
    SET_BLOCK = "set_block",
    SPAWN_ENTITY = "spawn_entity",
    AREA_OF_EFFECT = "area_of_effect",
    OFFSET = "offset"
}

export interface AddBlockBlockAction extends Action<BlockActionType.ADD_BLOCK> {
    type: BlockActionType.ADD_BLOCK;
    block: string;
}

export interface BonemealBlockAction extends Action<BlockActionType.BONEMEAL> {
    type: BlockActionType.BONEMEAL;
}

export interface ExecuteCommandBlockAction extends Action<BlockActionType.EXECUTE_COMMAND> {
    type: BlockActionType.EXECUTE_COMMAND;
    command: string;
    permission_level?: number;
}

export interface ExplodeBlockAction extends Action<BlockActionType.EXPLODE> {
    type: BlockActionType.EXPLODE;
    power: number;
    destruction_type: "break" | "destroy";
    damage_self: boolean;
    create_fire: boolean;
}

export interface ModifyBlockStateBlockAction extends Action<BlockActionType.MODIFY_BLOCK_STATE> {
    type: BlockActionType.MODIFY_BLOCK_STATE;
    property: string;
    value: string | number | boolean;
}

export interface SetBlockBlockAction extends Action<BlockActionType.SET_BLOCK> {
    type: BlockActionType.SET_BLOCK;
    block: string;
}

export interface SpawnEntityBlockAction extends Action<BlockActionType.SPAWN_ENTITY> {
    type: BlockActionType.SPAWN_ENTITY;
    entity_type: string;
    tag?: string;
}

// Block Meta Actions
export interface AreaOfEffectBlockAction extends Action<BlockActionType.AREA_OF_EFFECT> {
    type: BlockActionType.AREA_OF_EFFECT;
    radius: number;
    action: BlockAction;
}

export interface OffsetBlockAction extends Action<BlockActionType.OFFSET> {
    type: BlockActionType.OFFSET;
    offset: {x: number, y: number, z: number};
    action: BlockAction;
}

export type BlockAction =
    | AddBlockBlockAction
    | BonemealBlockAction
    | ExecuteCommandBlockAction
    | ExplodeBlockAction
    | ModifyBlockStateBlockAction
    | SetBlockBlockAction
    | SpawnEntityBlockAction
    | AreaOfEffectBlockAction
    | OffsetBlockAction;
//#endregion

//#region Item Actions
export enum ItemActionType {
    CONSUME = "consume",
    DAMAGE = "damage",
    HOLDER_ACTION = "holder_action",
    MERGE_NBT = "merge_nbt",
    MODIFY = "modify",
    REMOVE_ENCHANTMENT = "remove_enchantment"
}

export interface ConsumeItemAction extends Action<ItemActionType.CONSUME> {
    type: ItemActionType.CONSUME;
    amount?: number;
}

export interface DamageItemAction extends Action<ItemActionType.DAMAGE> {
    type: ItemActionType.DAMAGE;
    amount: number;
}

export interface HolderActionItemAction extends Action<ItemActionType.HOLDER_ACTION> {
    type: ItemActionType.HOLDER_ACTION;
    action: EntityAction;
}

export interface MergeNBTItemAction extends Action<ItemActionType.MERGE_NBT> {
    type: ItemActionType.MERGE_NBT;
    nbt: string;
}

export interface ModifyItemAction extends Action<ItemActionType.MODIFY> {
    type: ItemActionType.MODIFY;
    modifier: {
        operation: MathOperation;
        value: number;
    };
}

export interface RemoveEnchantmentItemAction extends Action<ItemActionType.REMOVE_ENCHANTMENT> {
    type: ItemActionType.REMOVE_ENCHANTMENT;
    enchantment: string;
}

export type ItemAction =
    | ConsumeItemAction
    | DamageItemAction
    | HolderActionItemAction
    | MergeNBTItemAction
    | ModifyItemAction
    | RemoveEnchantmentItemAction;
//#endregion

//#region Meta Actions
export enum MetaActionType {
    AND = "and",
    CHANCE = "chance",
    CHOICE = "choice",
    DELAY = "delay",
    IF_ELSE_LIST = "if_else_list",
    IF_ELSE = "if_else",
    NOTHING = "nothing",
    SIDE = "side"
}

export interface AndMetaAction extends Action<MetaActionType.AND> {
    type: MetaActionType.AND;
    actions: Array<AnyAction>;
}

export interface ChanceMetaAction extends Action<MetaActionType.CHANCE> {
    type: MetaActionType.CHANCE;
    chance: number;
    action: AnyAction;
}

export interface ChoiceMetaAction extends Action<MetaActionType.CHOICE> {
    type: MetaActionType.CHOICE;
    actions: AnyAction[];
}

export interface DelayMetaAction extends Action<MetaActionType.DELAY> {
    type: MetaActionType.DELAY;
    ticks: number;
    action: AnyAction;
}

export interface IfElseListMetaAction extends Action<MetaActionType.IF_ELSE_LIST> {
    type: MetaActionType.IF_ELSE_LIST;
    if_actions: Array<{
        condition: AnyCondition;
        action: AnyAction;
    }>;
    else_action?: AnyAction;
}

export interface IfElseMetaAction extends Action<MetaActionType.IF_ELSE> {
    type: MetaActionType.IF_ELSE;
    condition: AnyCondition;
    if_action: AnyAction;
    else_action?: AnyAction;
}

export interface NothingMetaAction extends Action<MetaActionType.NOTHING> {
    type: MetaActionType.NOTHING;
}

export interface SideMetaAction extends Action<MetaActionType.SIDE> {
    type: MetaActionType.SIDE;
    side: "client" | "server";
    action: AnyAction;
}

export type MetaAction =
    | AndMetaAction
    | ChanceMetaAction
    | ChoiceMetaAction
    | DelayMetaAction
    | IfElseListMetaAction
    | IfElseMetaAction
    | NothingMetaAction
    | SideMetaAction;
//#endregion

export type AnyAction =
    | BiEntityAction
    | EntityAction
    | BlockAction
    | ItemAction
    | MetaAction;