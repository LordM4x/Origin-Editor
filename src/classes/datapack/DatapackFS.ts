import DatapackManager from "./Datapack"
import { LootTable, MCFunction, PackMcMeta, Tag } from "../Origins/Common"
import fs, { mkdtemp, } from "fs/promises"
import path from "path"
import unzipper from "unzipper"
import { createReadStream, Dirent } from "fs"
import { Layer } from "../Origins/Layer"
import { Origin } from "../Origins/Origin"
import { parsePower, Power } from "../Origins/Power"
import { Advancement } from "../Origins/Advancement"

export class DatapackManagerFS extends DatapackManager {
  private datapackFolder: Array<Dirent>;
  private workingDirectoryPath: string;

  constructor() {
    super()
    this.datapackFolder = [];
    this.workingDirectoryPath = "";
  }

  //#region Loading from FS
  async loadDatapackFromPath(fsPath: string): Promise<void> {
    let tStats = await fs.stat(fsPath);
    this.workingDirectoryPath = fsPath;
    if (tStats.isFile() && path.extname(fsPath) === ".zip") {
      this.workingDirectoryPath = await mkdtemp(path.join(process.cwd(), 'datapack_unzip-'));
      await createReadStream(fsPath).pipe(unzipper.Extract({ path: this.workingDirectoryPath })).promise();
    }

    this.datapackFolder = await fs.readdir(this.workingDirectoryPath, { withFileTypes: true })
    let tDataFolder = this.datapackFolder.find(e => e.name === "data" && e.isDirectory());

    let tPackMCMeta = await this.readPackMcMeta();
    this.datapack["pack.mcmeta"] = tPackMCMeta;


    if (tDataFolder) {
      let tLayers = await this.readLayersFolder();
      this.datapack.data["origins"].origin_layers = tLayers;


      let tNamespaceFolders: Array<Dirent> = await fs.readdir(path.join(this.workingDirectoryPath, "data"), { withFileTypes: true });
      tNamespaceFolders = tNamespaceFolders.filter(e => e.isDirectory() && e.name !== "origins");

      for (let namespaceFolder of tNamespaceFolders) {
        let tNamespace = namespaceFolder.name;
        let tNamespacePath = path.join(this.workingDirectoryPath, "data", namespaceFolder.name);
        this.datapack.data[tNamespace] = {};
        
        let tOrigins: Array<Origin> = await this.readOrigins(path.join(tNamespacePath, "origins"), tNamespace);
        let tPowers: Array<Power> = await this.readPowers(path.join(tNamespacePath, "powers"));
        let tGlobalPowers: Array<Power> = await this.readPowers(path.join(tNamespacePath, "global_powers"));
        let tFunctions: Array<MCFunction> = await this.readMCFunctions(path.join(tNamespacePath, "functions"));
        let tAdvancements: Array<Advancement> = await this.readAdvancements(path.join(tNamespacePath, "advancements"));
        let tLootTables: Array<LootTable> = await this.readLootTables(path.join(tNamespacePath, "loot_tables"));
        let tTags: {[tagNamespace: string]: Tag[]} = await this.readTags(path.join(tNamespacePath, "tags"), );

        this.datapack.data[tNamespace].powers = tPowers;
        this.datapack.data[tNamespace].global_powers = tGlobalPowers;
        this.datapack.data[tNamespace].tags = tTags;
        this.datapack.data[tNamespace].advancements = tAdvancements;
        this.datapack.data[tNamespace].loot_tables = tLootTables;
        this.datapack.data[tNamespace].functions = tFunctions;
        this.datapack.data[tNamespace].origins = tOrigins;
      }

    } else {
      fs.mkdir(path.join(this.workingDirectoryPath, "data"));
    }


  }

  async readJSONFile(filePath: string){
    let tRaw = await fs.readFile(filePath, { encoding: "utf-8" });
    let tJSON = JSON.parse(tRaw);

    return tJSON;
  }

  async readPackMcMeta(): Promise<PackMcMeta> {
    let tContainsMcMeta = this.datapackFolder.find(e => e.name === "pack.mcmeta" && e.isFile());
    if ( !tContainsMcMeta) {
      this.datapack["pack.mcmeta"] = { pack: { description: "", pack_format: 88 } }
    } else {
      let tMcMetaRaw = await fs.readFile(path.join(this.workingDirectoryPath, "pack.mcmeta"), { encoding: "utf-8" });
      let tMcMetaJSON = JSON.parse(tMcMetaRaw);
      return tMcMetaJSON as PackMcMeta;
    }
    return {pack: {pack_format: 88, description: ""}} as PackMcMeta;
  }

  async readLayersFolder(): Promise<Array<Layer>> {
    let tLayersFolder: Array<Dirent>;

    // Check if origins and origin_layers folder exists
    let tOriginsWithLayersFolder: Array<Dirent> = await fs.readdir(path.join(this.workingDirectoryPath, "data", "origins"), { withFileTypes: true });
    if (tOriginsWithLayersFolder && tOriginsWithLayersFolder.find(e => e.name === "origin_layers")) {
      tLayersFolder = await fs.readdir(path.join(this.workingDirectoryPath, "data", "origins", "origin_layers"), { withFileTypes: true });
    } else { tLayersFolder = [] }

    let tLayers: Array<Layer> = [];
    if (tLayersFolder) {
      for (let layerFile of tLayersFolder) {
        let tLayerFile = await this.readJSONFile(path.join(this.workingDirectoryPath, "data", "origins", "origin_layers", layerFile.name));
        tLayers.push({
          name: tLayerFile["name"] ?? "",
          order: tLayerFile["order"] ?? 0,
          origins: tLayerFile["origins"] ?? [],
          enabled: tLayerFile["enabled"] ?? true,
          replace: tLayerFile["replace"] ?? false,
          guiTitle: tLayerFile["guiTitle"] ?? "",
          missingName: tLayerFile["missingName"] ?? "",
          missingDescription: tLayerFile["missingDescription"] ?? "",
          allowRandom: tLayerFile["allowRandom"] ?? true,
          allowRandomUnchoosable: tLayerFile["allowRandomUnchoosable"] ?? false,
          excludeRandom: tLayerFile["excludeRandom"] ?? [],
          defaultOrigin: tLayerFile["defaultOrigin"] ?? "",
          autoChoose: tLayerFile["autoChoose"] ?? false,
          hidden: tLayerFile["hidden"] ?? false,
          loadingPriority: tLayerFile["loadingPriority"] ?? 0
        });

      }
    }
    return tLayers;
  }

  async readOrigins(filePath: string, namespace: string): Promise<Array<Origin>> {
    let tOriginFiles: Array<Dirent> = await fs.readdir(filePath, { withFileTypes: true });

    if (tOriginFiles) {
      let tOrigins: Array<Origin> = [];
      for (let originFile of tOriginFiles) {
        let tOriginFile = await this.readJSONFile(path.join(filePath, originFile.name));
        tOrigins.push(new Origin(tOriginFile));
      }
      
      this.datapack.data[namespace]["origins"] = tOrigins;
      return tOrigins;
    }

    return [];
  }
  async readPowers(filePath: string): Promise<Array<Power>> {
    let tPowerFiles: Array<Dirent> = await fs.readdir(filePath, { withFileTypes: true });
    if (tPowerFiles) {
      let tPowers: Array<Power> = [];
      for (let powerFile of tPowerFiles) {
        let tPowerFile = await this.readJSONFile(path.join(filePath, powerFile.name));
        tPowers.push(parsePower(tPowerFile));
      }
      return tPowers;
    }
    return [];
  }

  async readMCFunctions(filePath: string): Promise<Array<MCFunction>> {
    let tFunctionFiles: Array<Dirent> = await fs.readdir(filePath, { withFileTypes: true });
    if (tFunctionFiles) {
      let tFunctions: Array<MCFunction> = [];
      for (let functionFile of tFunctionFiles) {
        let MCFunctionJson = await this.readJSONFile(path.join(filePath, functionFile.name));
        tFunctions.push(MCFunctionJson as MCFunction);
      }
      return tFunctions;
    }
    return [];
  }

  async readAdvancements(filePath: string): Promise<any> {
    let tAdvancementFiles: Array<Dirent> = await fs.readdir(filePath, { withFileTypes: true });
    if (tAdvancementFiles) {
      let tAdvancements: Array<Advancement> = [];
      for (let advancementFile of tAdvancementFiles) {
        let AdvancementJson = await this.readJSONFile(path.join(filePath, advancementFile.name));
        tAdvancements.push(AdvancementJson as Advancement);
      }
      return tAdvancements;
    }
  }
  async readLootTables(filePath: string): Promise<Array<LootTable>> {
    let tLootTableFiles: Array<Dirent> = await fs.readdir(filePath, { withFileTypes: true });
    if (tLootTableFiles) {
      let tLootTables: Array<LootTable> = [];
      for (let lootTableFile of tLootTableFiles) {
        let LootTableJson = await this.readJSONFile(path.join(filePath, lootTableFile.name));
        tLootTables.push(LootTableJson as LootTable);
      }
      return tLootTables;
    }
    return [];
  }
  async readTags(filePath: string): Promise<{[tagNamespace: string]: Tag[]}> {
    let tTagTypeFolders: Array<Dirent> = await fs.readdir(filePath, { withFileTypes: true }).catch(() => []);
    let tTags: {[tagNamespace: string]: Tag[]} = {};
    if (tTagTypeFolders) {
      for (let tagTypeFolder of tTagTypeFolders) {
        let tTagFiles: Array<Dirent> = await fs.readdir(path.join(filePath, tagTypeFolder.name), { withFileTypes: true }).catch(() => []);
        if (tTagFiles) {
          tTags[tagTypeFolder.name] = [];
          for (let tagFile of tTagFiles) {
            let TagJson = await this.readJSONFile(path.join(filePath, tagTypeFolder.name, tagFile.name));
            tTags[tagTypeFolder.name].push(TagJson as Tag);
          }
        }
      }
    }
    return tTags;
  }
}
