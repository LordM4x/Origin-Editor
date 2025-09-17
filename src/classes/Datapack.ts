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

type DatapackNode = FileNode | DirectoryNode;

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
export default class Datapack {
    constructor(private rootPath: string) {
        this.fileStructure = this.getFileStructure(this.rootPath);
    }

    private fileStructure: Record<string, any>;

    private getFileStructure(dir: string): Record<string, any> {
        const structure: Record<string, any> = {};

        fs.readdirSync(dir).forEach((file: string) => {
            const fullPath = path.join(dir, file);
            if (fs.statSync(fullPath).isDirectory()) {
                structure[file] = this.getFileStructure(fullPath);
            } else {
                structure[file] = null;
            }
        });
        return structure;
    }
}