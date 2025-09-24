import { JSONObject, LootTable, MCFunction, PackMcMeta, Predicate, Recipe, Tag } from "./Common"
import fs from "fs/promises"
import path from "path"
import unzipper from "unzipper"
import { Origin } from "./Origin"
import { Power } from "./Power"
import { Advancement } from "./Advancement"

export interface DatapackData {
  'pack.mcmeta': PackMcMeta
  data: {
    "origins": {
      origin_layers?: { [path: string]: JSONObject }
    }
    [namespace: string]: {
      origins?: { [path: string]: Origin }
      powers?: { [path: string]: Power }
      advancements?: { [path: string]: Advancement }
      functions?: { [path: string]: MCFunction }
      loot_tables?: { [path: string]: LootTable }
      predicates?: { [path: string]: Predicate }
      recipes?: { [path: string]: Recipe }
      structures?: { [path: string]: Buffer }
      tags?: {
        blocks?: { [path: string]: Tag }
        entity_types?: { [path: string]: Tag }
        fluids?: { [path: string]: Tag }
        functions?: { [path: string]: Tag }
        items?: { [path: string]: Tag }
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
          origin_layers: {}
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
  getAllAdvancements(namespace: string): { [path: string]: JSONObject } | undefined {
    return this.datapack.data[namespace]?.advancements
  }
  
  getAllFunctions(namespace: string): { [path: string]: MCFunction } | undefined {
    return this.datapack.data[namespace]?.functions
  }
  
  getAllLootTables(namespace: string): { [path: string]: LootTable } | undefined {
    return this.datapack.data[namespace]?.loot_tables
  }
  
getAllTags(namespace: string, type?: string): any {
    if (!this.datapack.data[namespace]?.tags) return undefined
    
    if (type) {
        // Safe way to access the tag type without the problematic type assertion
        const tags = this.datapack.data[namespace].tags
        return tags[type as keyof typeof tags]
    }
    
    return this.datapack.data[namespace].tags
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

export class DatapackManagerFS extends DatapackManager {

  constructor() {
    super()
  }
  //#region Export
  private async ensureDirectoryExists(dirPath: string): Promise<void> {
    await fs.mkdir(dirPath, { recursive: true })
  }

  private async writeJSONToFile(filePath: string, data: any): Promise<void> {
    await this.ensureDirectoryExists(path.dirname(filePath))
    await fs.writeFile(filePath, JSON.stringify(data, null, 2))
  }

  private async writeFunctionToFile(filePath: string, commands: string[]): Promise<void> {
    await this.ensureDirectoryExists(path.dirname(filePath))
    await fs.writeFile(filePath, commands.join('\n'))
  }

  private async writeBinaryToFile(filePath: string, data: Buffer): Promise<void> {
    await this.ensureDirectoryExists(path.dirname(filePath))
    await fs.writeFile(filePath, data)
  }

  // Save the entire datapack to filesystem
  async saveToFilesystem(outputPath: string): Promise<void> {
    // Write pack.mcmeta
    await this.writeJSONToFile(
      path.join(outputPath, 'pack.mcmeta'),
      this.datapack['pack.mcmeta']
    )

    // Write all namespaced data
    for (const [namespace, data] of Object.entries(this.datapack.data)) {
      await this.writeNamespaceData(outputPath, namespace, data)
    }
  }

  private async writeNamespaceData(outputPath: string, namespace: string, data: any, currentPath: string[] = []): Promise<void> {
    for (const [key, value] of Object.entries(data)) {
      const newPath = [...currentPath, key]
      
      if (key === 'functions' && typeof value === 'object') {
        // Handle functions
        const functionsPath = path.join(outputPath, 'data', namespace, 'functions')
        for (const [funcName, commands] of Object.entries(value as { [key: string]: MCFunction })) {
          await this.writeFunctionToFile(
            path.join(functionsPath, `${funcName}.mcfunction`),
            commands as string[]
          )
        }
      } else if (typeof value === 'object' && value !== null && !Buffer.isBuffer(value)) {
        // Handle JSON files
        if (key.endsWith('.json')) {
          // Direct JSON file
          const fullPath = path.join(outputPath, 'data', namespace, ...currentPath, key)
          await this.writeJSONToFile(fullPath, value)
        } else {
          // Recursively handle nested objects
          await this.writeNamespaceData(outputPath, namespace, value, newPath)
        }
      } else if (Buffer.isBuffer(value)) {
        // Handle binary files (structures)
        const fullPath = path.join(outputPath, 'data', namespace, ...currentPath, `${key}.nbt`)
        await this.writeBinaryToFile(fullPath, value)
      }
    }
  }

  // Helper method to write individual files (like your putJSON concept)
  async writeFile(data: any, outputPath: string, ...pathSegments: string[]): Promise<void> {
    const filePath = path.join(outputPath, ...pathSegments)
    
    if (Array.isArray(data)) {
      // Treat as function commands
      await this.writeFunctionToFile(filePath, data)
    } else if (Buffer.isBuffer(data)) {
      // Treat as binary data
      await this.writeBinaryToFile(filePath, data)
    } else {
      // Treat as JSON
      await this.writeJSONToFile(filePath, data)
    }
  }
  //#endregion

  //#region Import
   async loadFromFilesystem(inputPath: string): Promise<void> {
    try {
      const stats = await fs.stat(inputPath)
      
      if (stats.isDirectory()) {
        await this.loadFromFolder(inputPath)
      } else if (stats.isFile() && inputPath.endsWith('.zip')) {
        await this.loadFromZip(inputPath)
      } else {
        throw new Error('Input path must be a folder or .zip file')
      }
    } catch (error) {
      throw new Error(`Failed to load datapack: ${error}`)
    }
  }

  private async loadFromFolder(folderPath: string): Promise<void> {
    // Load pack.mcmeta
    const packMetaPath = path.join(folderPath, 'pack.mcmeta')
    try {
      const packMetaContent = await fs.readFile(packMetaPath, 'utf-8')
      this.datapack['pack.mcmeta'] = JSON.parse(packMetaContent)
    } catch (error) {
      console.warn(`Failed to load pack.mcmeta from ${packMetaPath}:`, error)
      this.datapack['pack.mcmeta'] = {
        pack: {
          description: '',
          pack_format: 15
        }
      }
    }

    // Load data folder
    const dataPath = path.join(folderPath, 'data')
    try {
      await fs.access(dataPath)
      await this.loadDataFolder(dataPath)
    } catch (error) {
      console.log(`Data folder not found at ${dataPath}, initializing empty datapack.`)
      throw error
    }
  }
    private async loadFromZip(zipPath: string): Promise<void> {
    // Read the entire zip file as buffer
    const zipBuffer = await fs.readFile(zipPath)
    
    // Open the zip directory
    const directory = await unzipper.Open.buffer(zipBuffer)
    
    // Process each file in the zip
    for (const entry of directory.files) {
      await this.processZipEntry(entry)
    }
  }

  private async processZipEntry(entry: unzipper.Entry): Promise<void> {
    if (entry.type === 'Directory') return

    const entryName = entry.path.replace(/\\/g, '/')
    
    // Handle pack.mcmeta
    if (entryName === 'pack.mcmeta') {
      const buffer = await entry.buffer()
      const content = buffer.toString('utf-8')
      this.datapack['pack.mcmeta'] = JSON.parse(content)
      return
    }

    // Process data files (same logic as before)
    if (entryName.startsWith('data/')) {
      const parts = entryName.split('/')
      if (parts.length < 3) return

      const namespace = parts[1]
      const resourceType = parts[2]
      const filePath = parts.slice(3).join('/')
      const cleanPath = filePath.replace(/\.(json|mcfunction|nbt)$/, '')
      
      if (!this.datapack.data[namespace]) {
        this.datapack.data[namespace] = {}
      }

      const buffer = await entry.buffer()
      const content = buffer.toString('utf-8')
      const namespaceData = this.datapack.data[namespace]

      // ... rest of the processing logic remains the same
      if (resourceType === 'functions' && entryName.endsWith('.mcfunction')) {
        namespaceData.functions ??= {}
        namespaceData.functions[cleanPath] = content.split('\n').filter(line => line.trim())
      }
      else if (entryName.endsWith('.json')) {
        try {
          const jsonData = JSON.parse(content)
          await this.processJsonEntry(jsonData, namespace, resourceType, cleanPath)
        } catch (error) {
          console.warn(`Failed to parse JSON file ${entryName}:`, error)
        }
      }
      else if (entryName.endsWith('.nbt')) {
        namespaceData.structures ??= {}
        namespaceData.structures[cleanPath] = buffer
      }
    }
  }

  private async processJsonEntry(jsonData: any, namespace: string, resourceType: string, cleanPath: string): Promise<void> {
    const namespaceData = this.datapack.data[namespace]
    
    switch (resourceType) {
      case 'advancements':
        namespaceData.advancements ??= {}
        namespaceData.advancements[cleanPath] = jsonData
        break
      case 'loot_tables':
        namespaceData.loot_tables ??= {}
        namespaceData.loot_tables[cleanPath] = jsonData
        break
      case 'predicates':
        namespaceData.predicates ??= {}
        namespaceData.predicates[cleanPath] = jsonData
        break
      case 'recipes':
        namespaceData.recipes ??= {}
        namespaceData.recipes[cleanPath] = jsonData
        break
      case 'tags':
        await this.loadTagFile(jsonData, namespace, cleanPath)
        break
      default:
        // Handle custom paths (like origins/origins, origins/powers, etc.)
        this.loadCustomResource(jsonData, namespace, resourceType, cleanPath)
    }
  }

  // The rest of the methods remain the same as previous version...
  private async loadDataFolder(dataPath: string): Promise<void> {
    const namespaces = await fs.readdir(dataPath)
    
    for (const namespace of namespaces) {
      const namespacePath = path.join(dataPath, namespace)
      const stats = await fs.stat(namespacePath)
      
      if (stats.isDirectory()) {
        this.datapack.data[namespace] = {}
        await this.loadNamespaceFolder(namespacePath, namespace)
      }
    }
  }

  private async loadNamespaceFolder(namespacePath: string, namespace: string): Promise<void> {
    const items = await fs.readdir(namespacePath)
    
    for (const item of items) {
      const itemPath = path.join(namespacePath, item)
      const stats = await fs.stat(itemPath)
      
      if (stats.isDirectory()) {
        await this.loadResourceTypeFolder(itemPath, namespace, item)
      }
    }
  }

  private async loadResourceTypeFolder(folderPath: string, namespace: string, resourceType: string): Promise<void> {
    const files = await this.readdirRecursive(folderPath)
    
    for (const file of files) {
      const relativePath = path.relative(folderPath, file.path)
      const cleanPath = relativePath.replace(/\\/g, '/').replace(/\.(json|mcfunction|nbt)$/, '')
      
      if (file.stats.isFile()) {
        await this.loadResourceFile(file.path, namespace, resourceType, cleanPath)
      }
    }
  }

  private async loadResourceFile(filePath: string, namespace: string, resourceType: string, cleanPath: string): Promise<void> {
    const content = await fs.readFile(filePath, 'utf-8')
    
    if (!this.datapack.data[namespace]) {
      this.datapack.data[namespace] = {}
    }
    
    const namespaceData = this.datapack.data[namespace]

    if (resourceType === 'functions' && filePath.endsWith('.mcfunction')) {
      namespaceData.functions ??= {}
      namespaceData.functions[cleanPath] = content.split('\n').filter(line => line.trim())
    } 
    else if (filePath.endsWith('.json')) {
      const jsonData = JSON.parse(content)
      
      switch (resourceType) {
        case 'advancements':
          namespaceData.advancements ??= {}
          namespaceData.advancements[cleanPath] = jsonData
          break
        case 'loot_tables':
          namespaceData.loot_tables ??= {}
          namespaceData.loot_tables[cleanPath] = jsonData
          break
        case 'predicates':
          namespaceData.predicates ??= {}
          namespaceData.predicates[cleanPath] = jsonData
          break
        case 'recipes':
          namespaceData.recipes ??= {}
          namespaceData.recipes[cleanPath] = jsonData
          break
        case 'tags':
          await this.loadTagFile(jsonData, namespace, cleanPath)
          break
        default:
          this.loadCustomResource(jsonData, namespace, resourceType, cleanPath)
      }
    }
    else if (filePath.endsWith('.nbt')) {
      namespaceData.structures ??= {}
      const buffer = await fs.readFile(filePath)
      namespaceData.structures[cleanPath] = buffer
    }
  }

private async loadTagFile(jsonData: any, namespace: string, cleanPath: string): Promise<void> {
    // Ensure tags object exists
    this.datapack.data[namespace].tags ??= {}
    
    const tags = this.datapack.data[namespace].tags
    const tagType = path.dirname(cleanPath)
    const tagName = path.basename(cleanPath)
    
    // Ensure the tag type category exists
    tags[tagType] ??= {}
    
    // Set the tag data
    tags[tagType]![tagName] = jsonData
}

  private loadCustomResource(jsonData: any, namespace: string, resourceType: string, cleanPath: string): void {
    const pathSegments = resourceType.split('/')
    
    let currentLevel: any = this.datapack.data[namespace]
    
    for (const segment of pathSegments) {
      if (!currentLevel[segment]) {
        currentLevel[segment] = {}
      }
      currentLevel = currentLevel[segment]
    }
    
    const fileName = path.basename(cleanPath)
    currentLevel[fileName] = jsonData
  }

  private async readdirRecursive(dir: string) {
    const results: Array<{ path: string; stats: Awaited<ReturnType<typeof fs.stat>> }> = []
    
    async function read(currentDir: string): Promise<void> {
      const items = await fs.readdir(currentDir)
      
      for (const item of items) {
        const fullPath = path.join(currentDir, item)
        const stats = await fs.stat(fullPath)
        
        if (stats.isDirectory()) {
          await read(fullPath)
        } else {
          results.push({ path: fullPath, stats })
        }
      }
    }
    
    await read(dir)
    return results
}
}
