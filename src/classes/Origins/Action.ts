import { ActionType, MathOperation, PositionType, Target } from "./Common";

export interface Action {
    type: ActionType;
}

export interface ApplyEffectAction extends Action {
    type: ActionType.APPLY_EFFECT;
    effect: string;
    duration: number;
    amplifier?: number;
}

export interface ChanceAction extends Action {
    type: ActionType.CHANCE;
    chance: number;
    action: EntityAction;
}

export interface DamageAction extends Action {
    type: ActionType.DAMAGE;
    amount: number;
}

export interface EffectAction extends Action {
    type: ActionType.EFFECT;
    action: "add" | "remove" | "remove_all";
    effect?: string;
}

export interface ExecuteCommandAction extends Action {
    type: ActionType.EXECUTE_COMMAND;
    command: string;
    permission_level?: number;
}

export interface ExplosionAction extends Action {
    type: ActionType.EXPLOSION;
    power: number;
    destruction_type: "break" | "destroy";
    damage_self: boolean;
    create_fire: boolean;
}

export interface ExtinguishAction extends Action {
    type: ActionType.EXTINGUISH;
}

export interface FeedAction extends Action {
    type: ActionType.FEED;
    food: number;
    saturation: number;
}

export interface HealAction extends Action {
    type: ActionType.HEAL;
    amount: number;
}

export interface ModifyAction extends Action {
    type: ActionType.MODIFY;
    modifier: {
        operation: MathOperation;
        value: number;
    };
    target: Target;
}

export interface ParticleAction extends Action {
    type: ActionType.PARTICLE;
    particle: string;
    count: number;
    speed: number;
    spread: [number, number, number];
}

export interface PlaySoundAction extends Action {
    type: ActionType.PLAY_SOUND;
    sound: string;
    volume?: number;
    pitch?: number;
}

export interface SetOnFireAction extends Action {
    type: ActionType.SET_ON_FIRE;
    duration: number;
}

export interface SpawnEntityAction extends Action {
    type: ActionType.SPAWN_ENTITY;
    entity_type: string;
    tag?: string;
    position?: {
        type: PositionType;
        offset?: [number, number, number];
    };
}

export interface SummonEntityAction extends Action {
    type: ActionType.SUMMON_ENTITY;
    entity_type: string;
    tag?: string;
}

export interface SwapAction extends Action {
    type: ActionType.SWAP;
    entity_action: EntityAction;
}

export interface TeleportAction extends Action {
    type: ActionType.TELEPORT;
    target: Target;
}

export interface TriggerAction extends Action {
    type: ActionType.TRIGGER;
    power: string;
}

export interface WaitAction extends Action {
    type: ActionType.WAIT;
    time: number;
    action: EntityAction;
}

export type EntityAction =
    | ApplyEffectAction
    | ChanceAction
    | DamageAction
    | EffectAction
    | ExecuteCommandAction
    | ExplosionAction
    | ExtinguishAction
    | FeedAction
    | HealAction
    | ModifyAction
    | ParticleAction
    | PlaySoundAction
    | SetOnFireAction
    | SpawnEntityAction
    | SummonEntityAction
    | SwapAction
    | TeleportAction
    | TriggerAction
    | WaitAction;