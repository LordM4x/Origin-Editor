import DatapackManager from "./Datapack"
import { Dictionary, LootTable, MCFunction, PackMcMeta, Tag } from "../Origins/Common"
import fs, { mkdtemp } from "fs/promises"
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
  async folderExists(fsPath: string): Promise<boolean> {
    try {
      const stats = await fs.stat(fsPath);
      return stats.isDirectory();
    } catch {
      return false;
    }
  }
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

        let tOrigins: Dictionary<Origin> = await this.readOrigins(path.join(tNamespacePath, "origins"));
        let tPowers: Dictionary<Power> = await this.readPowers(path.join(tNamespacePath, "powers"));
        let tGlobalPowers: Dictionary<Power> = await this.readPowers(path.join(tNamespacePath, "global_powers"));
        let tFunctions: Dictionary<MCFunction> = await this.readMCFunctions(path.join(tNamespacePath, "functions"));
        let tAdvancements: Dictionary<Advancement> = await this.readAdvancements(path.join(tNamespacePath, "advancements"));
        let tLootTables: Dictionary<LootTable> = await this.readLootTables(path.join(tNamespacePath, "loot_tables"));
        let tTags: Dictionary<Dictionary<Tag>> = await this.readTags(path.join(tNamespacePath, "tags"));
        // let tPowers: Array<Power> = await this.readPowers(path.join(tNamespacePath, "powers"));
        // let tGlobalPowers: Array<Power> = await this.readPowers(path.join(tNamespacePath, "global_powers"));
        // let tFunctions: Array<MCFunction> = await this.readMCFunctions(path.join(tNamespacePath, "functions"));
        // let tAdvancements: Array<Advancement> = await this.readAdvancements(path.join(tNamespacePath, "advancements"));
        // let tLootTables: Array<LootTable> = await this.readLootTables(path.join(tNamespacePath, "loot_tables"));
        // let tTags: { [tagNamespace: string]: Tag[] } = await this.readTags(path.join(tNamespacePath, "tags"),);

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

  async readJSONFile(filePath: string) {
    try {
      let tRaw = await fs.readFile(filePath, { encoding: "utf-8" });
      let tJSON = JSON.parse(tRaw);
      return tJSON;
    } catch (error) {
      this.handleReject(error);
      return null;
    }
  }

  async readPackMcMeta(): Promise<PackMcMeta> {
    let tContainsMcMeta = this.datapackFolder.find(e => e.name === "pack.mcmeta" && e.isFile());
    if (!tContainsMcMeta) {
      this.datapack["pack.mcmeta"] = { pack: { description: "", pack_format: 88 } }
    } else {
      let tMcMetaRaw = await fs.readFile(path.join(this.workingDirectoryPath, "pack.mcmeta"), { encoding: "utf-8" });
      let tMcMetaJSON = JSON.parse(tMcMetaRaw);
      return tMcMetaJSON as PackMcMeta;
    }
    return { pack: { pack_format: 88, description: "" } } as PackMcMeta;
  }

  async readLayersFolder(): Promise<Array<Layer>> {
    let tLayersFolder: Array<Dirent>;
    let tPath = path.join(this.workingDirectoryPath, "data", "origins")

    if (!(await this.folderExists(path.dirname(tPath)))) {
      console.log(`Parent folder does not exist: ${path.dirname(tPath)}`);
      fs.mkdir(path.dirname(tPath), { recursive: true });
    } else {
      // Check if origins and origin_layers folder exists
      let tOriginsWithLayersFolder: Array<Dirent> = [];
      if (await this.folderExists(tPath)) {
        tOriginsWithLayersFolder = await fs.readdir(tPath, { withFileTypes: true });
        if (tOriginsWithLayersFolder && tOriginsWithLayersFolder.find(e => e.name === "origin_layers")) {
          const originLayersPath = path.join(this.workingDirectoryPath, "data", "origins", "origin_layers");
          if (await this.folderExists(originLayersPath)) {
            tLayersFolder = await fs.readdir(originLayersPath, { withFileTypes: true });
          } else {
            tLayersFolder = [];
          }
        } else {
          tLayersFolder = [];
        }
      } else {
        tLayersFolder = [];
      }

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

        return tLayers;
      }
    }
    return [];
  }

  handleReject(reason: any) {
    console.error("Failed to load:", reason);
  }

  async readOrigins(filePath: string): Promise<Dictionary<Origin>> {
    if (!(await this.folderExists(filePath))) {
      console.log(`Parent folder does not exist: ${path.dirname(filePath)}`);
      fs.mkdir(path.dirname(filePath), { recursive: true });
    } else {
      let tOriginFiles: Array<Dirent> = await fs.readdir(filePath, { withFileTypes: true });
      if (tOriginFiles) {
        let tOrigins: Dictionary<Origin> = {};
        for (let originFile of tOriginFiles) {
          let tOriginFile = await this.readJSONFile(path.join(filePath, originFile.name));
          tOrigins[originFile.name] = new Origin(tOriginFile);
        }

        return tOrigins;
      }
    }

    return {};
  }
  async readPowers(filePath: string): Promise<Dictionary<Power>> {
    let tExists = await this.folderExists(filePath)
    if (!tExists) {
      fs.mkdir(path.dirname(filePath), { recursive: true });
    } else {
      let tPowerFiles: Array<Dirent> = await fs.readdir(filePath, { withFileTypes: true });
      if (tPowerFiles) {
        let tPowers: Dictionary<Power> = {};
        for (let powerFile of tPowerFiles) {
          let tPowerFile = await this.readJSONFile(path.join(filePath, powerFile.name));
          tPowers[powerFile.name] =parsePower(tPowerFile);
        }
        return tPowers;
      }
    }
    return {};

  }

  async readMCFunctions(filePath: string): Promise<Dictionary<MCFunction>> {
    if (!(await this.folderExists(filePath))) {
      console.log(`Parent folder does not exist: ${path.dirname(filePath)} creating new directory`);
      fs.mkdir(path.dirname(filePath), { recursive: true });
    } else {
      let tFunctionFiles: Array<Dirent> = await fs.readdir(filePath, { withFileTypes: true });
      if (tFunctionFiles) {
        let tFunctions: Dictionary<MCFunction> = {};
        for (let functionFile of tFunctionFiles) {
          let MCFunctionJson = await this.readJSONFile(path.join(filePath, functionFile.name));
          tFunctions[functionFile.name] = MCFunctionJson as MCFunction;
        }
        return tFunctions;
      }
    }
    return {};
  }

  async readAdvancements(filePath: string): Promise<Dictionary<Advancement>> {
    if (!(await this.folderExists(filePath))) {
      fs.mkdir(path.dirname(filePath), { recursive: true });
    } else {
      let tAdvancementFiles: Array<Dirent> = await fs.readdir(filePath, { withFileTypes: true });
      if (tAdvancementFiles) {
        let tAdvancements: Dictionary<Advancement> = {};
        for (let advancementFile of tAdvancementFiles) {
          let AdvancementJson = await this.readJSONFile(path.join(filePath, advancementFile.name));
          tAdvancements[advancementFile.name] = AdvancementJson as Advancement;
        }
        return tAdvancements;
      }
    }
    return {};
  }
  async readLootTables(filePath: string): Promise<Dictionary<LootTable>> {
    if (!(await this.folderExists(filePath))) {
      fs.mkdir(path.dirname(filePath), { recursive: true });
    } else {
      let tLootTableFiles: Array<Dirent> = await fs.readdir(filePath, { withFileTypes: true });
      if (tLootTableFiles) {
        let tLootTables: Dictionary<LootTable> = {};
        for (let lootTableFile of tLootTableFiles) {
          let LootTableJson = await this.readJSONFile(path.join(filePath, lootTableFile.name));
          tLootTables[lootTableFile.name] = LootTableJson as LootTable;
        }
        return tLootTables;
      }
    }
    return {};
  }
  async readTags(filePath: string): Promise<Dictionary<Dictionary<Tag>>> {
    if (!(await this.folderExists(filePath))) {
      fs.mkdir(path.dirname(filePath), { recursive: true });
    } else {
      let tTagTypeFolders: Array<Dirent> = await fs.readdir(filePath, { withFileTypes: true }).catch(() => []);
      let tTags: Dictionary<Dictionary<Tag>> = {};
      if (tTagTypeFolders) {
        for (let tagTypeFolder of tTagTypeFolders) {
          let tTagFiles: Array<Dirent> = await fs.readdir(path.join(filePath, tagTypeFolder.name), { withFileTypes: true }).catch(() => []);
          if (tTagFiles) {
            if (!tTags[tagTypeFolder.name]) {
              tTags[tagTypeFolder.name] = {};
            }
            for (let tagFile of tTagFiles) {
              let TagJson = await this.readJSONFile(path.join(filePath, tagTypeFolder.name, tagFile.name));
              tTags[tagTypeFolder.name][tagFile.name] = TagJson as Tag;
            }
          }
        }
      }

      return tTags;
    }
    return {};
  }

	async saveFile(filePath: string, data: Object): Promise<void> {
		let tDataString = JSON.stringify(data, null, 4);
		fs.writeFile(path.join(this.workingDirectoryPath, filePath), tDataString);
	}
}
