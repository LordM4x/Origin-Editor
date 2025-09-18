import { Power } from "./Power";

export class GlobalPowerSet {
    entityTypes: string; //Entity types affected can be a Tag or an Identifier so "minecraft:zombie" or "#minecraft:undead"
    powers: Array<Power>;
    order: number; //Determines the order in which the power set is applied

    constructor() {
        this.entityTypes = "";
        this.powers = [];
        this.order = 0;
    }
}