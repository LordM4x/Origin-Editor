import { Advancement } from "./Advancement";
import { Power } from "./Power";

export class Origin {
    powers: Array<Power>; //List of powers granted by the origin
    icon: string;
    unchoosable: boolean; //True if not choosable in the origin selection screen
    private order: number; //Order in the origin selection screen
    impact: number //between 0-3, 0 being the least impactful, 3 being the most impactful
    name: string; //Displayname of the Origin
    description: string; //Description of the Origin
    upgrades: Array<Upgrade>; //Upgrades for the origin
    loadingPriority: number; //Determines the order in which origins are loaded, higher numbers load later and override others with the same ID

    constructor();
    constructor(jsonObject: any);
    
    constructor(jsonObject?: any){
        this.powers = jsonObject["powers"].map() ?? [];
        this.icon = jsonObject["icon"] ?? { item: "minecraft:stone" };
        this.unchoosable = jsonObject["unchoosable"] ?? false;
        this.order = jsonObject["order"] ?? 0;
        this.impact = jsonObject["impact"] ?? "neutral";
        this.name = jsonObject["name"] ?? "";
        this.description = jsonObject["description"] ?? [];
        this.upgrades = jsonObject["upgrades"] ?? [];
        this.loadingPriority = jsonObject["loadingPriority"] ?? 0;
    }



    get Order(): number | null {
        return this.order;
    }

    set Order(value: number) {
        if (value < 0 || value > 3) {
            throw new Error("Order must be between 1 and 3.");
        }
        this.order = value;
    }
}

export class Upgrade {
    advancement: Advancement; //Condition for the upgrade to be applied (Advancement Identifier is in the JSON)
    origin: string; //The origin to upgrade to as identifier
    announcement: string; //Announcement message when the upgrade is applied

    constructor() {
        this.advancement = {} as Advancement;
        this.origin = "";
        this.announcement = "";
    }
}