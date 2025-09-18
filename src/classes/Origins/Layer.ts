import { Origin } from "./Origin";

export class Layer {
    order: number | null; //Determines the order in which layers are displayed in the origin selection screen
    origins: Array<Origin>; //List of origins in the layer
    enabled: boolean; //True if the layer is enabled
    replace: boolean; //True if the layer replaces all previously loaded versions of itself instead of merging with them
    name: string; //Displayname of the layer
    guiTitle: string; //Title of the origin selection screen when this layer is active
    missingName: string; //Display name of the origin shown when nothing is assigned to this layer
    missingDescription: string; //Description of the origin shown when nothing is assigned to this layer
    allowRandom: boolean; //True if the random origin choice is shown when this layer is active
    allowRandomUnchoosable: boolean; //True if unchoosable origins can be chosen by the random choice
    excludeRandom: Array<Origin> | null; //List of origins that cannot be chosen by the random choice
    defaultOrigin: Origin | null; //The origin that is chosen by default when this layer is active, or null if none is chosen by default
    autoChoose: boolean; //If only one choice is available, automatically choose it and skip the origin selection screen
    hidden: boolean; //True if the layer is hidden in the origin view screen
    loadingPriority: number; //Determines the order in which layers are loaded, higher numbers load later and override others with the same ID

    constructor() {
        this.order = null;
        this.origins = [];
        this.enabled = true;
        this.replace = false;
        this.name = "";
        this.guiTitle = "";
        this.missingName = "";
        this.missingDescription = "";
        this.allowRandom = true;
        this.allowRandomUnchoosable = false;
        this.excludeRandom = null;
        this.defaultOrigin = null;
        this.autoChoose = false;
        this.hidden = false;
        this.loadingPriority = 0;
    }
}