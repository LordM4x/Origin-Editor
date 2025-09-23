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

    constructor() {
        this.powers = [];
        this.icon = "";
        this.unchoosable = false;
        this.order = -1;
        this.impact = 0;
        this.name = "";
        this.description = "";
        this.upgrades = [];
        this.loadingPriority = 0;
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