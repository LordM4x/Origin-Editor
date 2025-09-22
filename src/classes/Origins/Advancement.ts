export interface Advancement {
    display?: {
        title: string | {
            translate: string;
            with?: Array<string | number | boolean>;
        };
        description: string | {
            translate: string;
            with?: Array<string | number | boolean>;
        };
        icon: {
            item: string;
            nbt?: string;
        };
        frame: "task" | "challenge" | "goal";
        background?: string;
        show_toast?: boolean;
        announce_to_chat?: boolean;
        hidden?: boolean;
    };
    parent?: string;
    criteria: {
        [key: string]: {
            trigger: string;
            conditions?: {
                [key: string]: any;
            };
        };
    };
    requirements?: Array<string[]>;
    rewards?: {
        recipes?: string[];
        loot?: string[];
        experience?: number;
        function?: string;
    };
}
