import fs from 'fs';
import path from 'path';

interface FileNode {
    type: 'file';
    name: string;
    path: string;
}

interface DirectoryNode {
    type: 'directory';
    name: string;
    path: string;
    children: Array<FileNode | DirectoryNode>;
}
/**
 * Recursively gets all file paths from a directory.
 * Returns an array of absolute file paths.
 */
export function getAllFilePaths(dir: string): string[] {
    let results: string[] = [];
    const list = fs.readdirSync(dir);
    for (const file of list) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            results = results.concat(getAllFilePaths(fullPath));
        } else {
            results.push(fullPath);
        }
    }
    return results;
}

/**
 * Gets all file paths from a specific list of file names within a directory (recursively).
 * Returns an array of absolute file paths that match the given file names.
 */
export function getSpecificFilePaths(dir: string, fileNames: string[]): string[] {
    let results: string[] = [];
    const list = fs.readdirSync(dir);
    for (const file of list) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            results = results.concat(getSpecificFilePaths(fullPath, fileNames));
        } else if (fileNames.includes(file)) {
            results.push(fullPath);
        }
    }
    return results;
}

/**
 * Loads a datapack structure from a folder.
 * Returns a DirectoryNode representing the folder structure.
 */
export function loadDatapackFromFolder(folderPath: string): DirectoryNode {
    const name = path.basename(folderPath);
    const node: DirectoryNode = {
        type: 'directory',
        name,
        path: folderPath,
        children: []
    };
    const entries = fs.readdirSync(folderPath);
    for (const entry of entries) {
        const entryPath = path.join(folderPath, entry);
        const stat = fs.statSync(entryPath);
        if (stat.isDirectory()) {
            node.children.push(loadDatapackFromFolder(entryPath));
        } else {
            node.children.push({
                type: 'file',
                name: entry,
                path: entryPath
            });
        }
    }
    return node;
}

/**
 * Saves JSON data to the corresponding FileNode paths.
 * Accepts a mapping of FileNode to data objects.
 * Overwrites the files with the provided JSON data.
 */
export function saveJsonDataToFileNodes(fileDataMap: Map<FileNode, any>): void {
    for (const [fileNode, data] of fileDataMap.entries()) {
        writeJsonFile(fileNode.path, data);
    }
}

/**
 * Reads and parses a JSON file from a FileNode.
 * Returns the parsed object, or throws if the file is not valid JSON.
 */
export function readJsonFileFromNode<T = any>(fileNode: FileNode): T {
    return readJsonFile<T>(fileNode.path);
}

/**
 * Writes an object as JSON to the given FileNode.
 * Overwrites the file if it exists.
 */
export function writeJsonFileToNode(fileNode: FileNode, data: any): void {
    writeJsonFile(fileNode.path, data);
}
export function saveJsonDataToFiles(fileDataMap: Record<string, any>): void {
    for (const filePath in fileDataMap) {
        writeJsonFile(filePath, fileDataMap[filePath]);
    }
}

type DatapackNode = FileNode | DirectoryNode;
/**
 * Reads and parses a JSON file at the given path.
 * Returns the parsed object, or throws if the file is not valid JSON.
 */
export function readJsonFile<T = any>(filePath: string): T {
    const content = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(content) as T;
}

/**
 * Writes an object as JSON to the given file path.
 * Overwrites the file if it exists.
 */
export function writeJsonFile(filePath: string, data: any): void {
    const json = JSON.stringify(data, null, 2);
    fs.writeFileSync(filePath, json, 'utf-8');
}
export class MinecraftDatapackStructure {
    static defaultStructure(): DirectoryNode {
        return {
            type: 'directory',
            name: '',
            path: '',
            children: [
                {
                    type: 'directory',
                    name: 'data',
                    path: 'data',
                    children: []
                },
                {
                    type: 'file',
                    name: 'pack.mcmeta',
                    path: 'pack.mcmeta'
                }
            ]
        };
    }

    /**
     * Recursively searches for a file by name.
     * Returns the first FileNode found with the given name, or undefined.
     */
    static findFileByName(node: DatapackNode, fileName: string): FileNode | undefined {
        if (node.type === 'file' && node.name === fileName) {
            return node;
        }
        if (node.type === 'directory') {
            for (const child of node.children) {
                const found = this.findFileByName(child, fileName);
                if (found) return found;
            }
        }
        return undefined;
    }

    /**
     * Returns all FileNodes with the given name.
     */
    static findAllFilesByName(node: DatapackNode, fileName: string): FileNode[] {
        let results: FileNode[] = [];
        if (node.type === 'file' && node.name === fileName) {
            results.push(node);
        }
        if (node.type === 'directory') {
            for (const child of node.children) {
                results = results.concat(this.findAllFilesByName(child, fileName));
            }
        }
        return results;
    }
}