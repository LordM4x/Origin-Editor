import { JSONObject, LootTable, MCFunction, PackMcMeta, Predicate, Recipe, Tag, Dictionary } from '../Origins/Common';
import { Origin } from "../Origins/Origin"
import { Power } from "../Origins/Power"
import { Advancement } from "../Origins/Advancement"
import { Layer } from "../Origins/Layer"

export interface DatapackData {
  'pack.mcmeta': PackMcMeta
  data: {
    "origins": {
      origin_layers?: Layer[]
    }
    [namespace: string]: {
      origins?: Dictionary<Origin>
      powers?: Dictionary<Power>
      global_powers?: Dictionary<Power>
      advancements?: Dictionary<Advancement>
      functions?: Dictionary<MCFunction>
      loot_tables?: Dictionary<LootTable>
      predicates?: Dictionary<Predicate>
      recipes?: Dictionary<Recipe>
      structures?: Dictionary<Buffer>
      tags?: {
        blocks?: Dictionary<Tag>
        entity_types?: Dictionary<Tag>
        fluids?: Dictionary<Tag>
        functions?: Dictionary<Tag>
        items?: Dictionary<Tag>
      },
      [customPath: string]: any
    }
  }
}

export default class DatapackManager {
  protected datapack: DatapackData

  constructor() {
    this.datapack = {
      'pack.mcmeta': {
        pack: {
          description: '',
          pack_format: 15
        }
      },
      data: {
        origins: {
          origin_layers: []
        }
      }
    }
  }

  // Initialize with metadata
  init(metadata: PackMcMeta): void {
    this.datapack['pack.mcmeta'] = metadata
  }
  
  //#region Setters
  // Base setter function - your requested API
  setData(data: DatapackData): void {
    this.datapack = data
  }
  setJSON(data: any, namespace: string, ...pathSegments: string[]): void {
    if (!this.datapack.data[namespace]) {
      this.datapack.data[namespace] = {}
    }
    
    let currentLevel: any = this.datapack.data[namespace]
    
    // Navigate through path segments, creating objects as needed
    for (let i = 0; i < pathSegments.length - 1; i++) {
      const segment = pathSegments[i]
      if (!currentLevel[segment]) {
        currentLevel[segment] = {}
      }
      currentLevel = currentLevel[segment]
    }
    
    // Set the final value (remove .json extension if present)
    const finalSegment = pathSegments[pathSegments.length - 1].replace('.json', '')
    currentLevel[finalSegment] = data
  }
  
  // Convenience setters for common types
  setAdvancement(namespace: string, path: string, advancement: JSONObject): void {
    this.setJSON(advancement, namespace, 'advancements', `${path}.json`)
  }
  
  setFunction(namespace: string, path: string, commands: string[]): void {
    if (!this.datapack.data[namespace]) {
      this.datapack.data[namespace] = {}
    }
    this.datapack.data[namespace].functions ??= {}
    this.datapack.data[namespace].functions[path] = commands
  }
  
  setLootTable(namespace: string, path: string, lootTable: LootTable): void {
    this.setJSON(lootTable, namespace, 'loot_tables', `${path}.json`)
  }
  
  setTag(namespace: string, type: string, path: string, tag: Tag): void {
    this.setJSON(tag, namespace, 'tags', type, `${path}.json`)
  }
  
  // Origins-specific setters
  setOriginPower(namespace: string, powerName: string, powerData: JSONObject): void {
    this.setJSON(powerData, namespace, 'origins', 'powers', `${powerName}.json`)
  }
  
  setOriginLayer(namespace: string, layerName: string, layerData: JSONObject): void {
    this.setJSON(layerData, namespace, 'origins', 'origin_layers', `${layerName}.json`)
  }
  
  setOrigin(namespace: string, originName: string, originData: JSONObject): void {
    this.setJSON(originData, namespace, 'origins', 'origins', `${originName}.json`)
  }
  //#endregion
  
  //#region Getters
  // Base getter function
  getPackMcMeta(): PackMcMeta | undefined {
    return this.datapack['pack.mcmeta']
  }

  getData(): DatapackData['data'] {
    return this.datapack.data;
  }

  getDatapack(): DatapackData {
    return this.datapack;
  }

  getJSON<T = any>(namespace: string, ...pathSegments: string[]): T | undefined {
    if (!this.datapack.data[namespace]) {
      return undefined
    }
    
    let currentLevel: any = this.datapack.data[namespace]
    
    for (const segment of pathSegments) {
      const cleanSegment = segment.replace('.json', '')
      if (!currentLevel?.[cleanSegment]) {
        return undefined
      }
      currentLevel = currentLevel[cleanSegment]
    }
    
    return currentLevel as T
  }

  // Get specific resource
  getAdvancement(namespace: string, path: string): JSONObject | undefined {
    return this.getJSON(namespace, 'advancements', path)
  }
  
  getFunction(namespace: string, path: string): MCFunction | undefined {
    return this.datapack.data[namespace]?.functions?.[path]
  }
  
  getLootTable(namespace: string, path: string): LootTable | undefined {
    return this.getJSON(namespace, 'loot_tables', path)
  }
  
  getTag(namespace: string, type: string, path: string): Tag | undefined {
    return this.getJSON(namespace, 'tags', type, path)
  }
  
  // Get all nodes of a specific type
  getAllAdvancements(namespace: string): Dictionary<JSONObject> | undefined {
    return this.datapack.data[namespace]?.advancements
  }
  
  getAllFunctions(namespace: string): Dictionary<MCFunction> | undefined {
    return this.datapack.data[namespace]?.functions
  }
  
  getAllLootTables(namespace: string): Dictionary<LootTable> | undefined {
    return this.datapack.data[namespace]?.loot_tables
  }


getAllTags(namespace: string): Dictionary<Dictionary<Tag>>;
getAllTags(namespace: string, type: 'blocks' | 'entity_types' | 'fluids' | 'functions' | 'items'): Dictionary<Tag>;

getAllTags(namespace: string, type?: 'blocks'|'entity_types'|'fluids'|'functions'|'items'): Dictionary<Tag> | Dictionary<Dictionary<Tag>> {
    const tTags = this.datapack.data[namespace]?.tags ?? {};
    if (type) {
        return tTags[type] ?? {};
    } else {
        return tTags;
    }
}
  
  // Get all data nodes for a namespace
  getNamespaceData(namespace: string): DatapackData['data'][string] | undefined {
    return this.datapack.data[namespace]
  }
  
  // Get all namespaces
  getAllNamespaces(): string[] {
    return Object.keys(this.datapack.data)
  }
  
  // Check if a resource exists
  hasResource(namespace: string, ...pathSegments: string[]): boolean {
    return this.getJSON(namespace, ...pathSegments) !== undefined
  }
  //#endregion
  //#region Delete functions
    // Delete a resource
  deleteResource(namespace: string, ...pathSegments: string[]): boolean {
    if (!this.datapack.data[namespace]) return false

    let currentLevel: any = this.datapack.data[namespace]
    const segments = pathSegments.map(s => s.replace('.json', ''))
    
    for (let i = 0; i < segments.length - 1; i++) {
      if (!currentLevel[segments[i]]) return false
      currentLevel = currentLevel[segments[i]]
    }
    
    const finalSegment = segments[segments.length - 1]
    if (currentLevel[finalSegment] !== undefined) {
      delete currentLevel[finalSegment]
      return true
    }
    
    return false
  }

  deleteAdvancement(namespace: string, path: string): boolean {
    return this.deleteResource(namespace, 'advancements', path)
  }

  deleteFunction(namespace: string, path: string): boolean {
    if (this.datapack.data[namespace]?.functions?.[path]) {
      delete this.datapack.data[namespace].functions[path]
      return true
    }
    return false
  }
  //#endregion
    
}

