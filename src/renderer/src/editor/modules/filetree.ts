
export default class FileTree {
    title: string;
    private nodes: Array<TreeNode>;

    constructor() {
        this.title = '';
        this.nodes = [];
    }

    put(node: TreeNode): void {
        this.nodes.push(node);
    }

    getNodes(): Array<TreeNode> {
        return this.nodes;
    }



}

export class TreeNode {
    name: string;
    path: Array<string>;
    private type: 'file' | 'folder';
    private children: Array<TreeNode> | null;
    

    constructor() {
        this.name = '';
        this.type = 'file';
        this.children = null;
        this.path = [];
    }

    static newFile(name: string): TreeNode {
        let newNode = new TreeNode();
        newNode.name = name;
        newNode.type = 'file';
        newNode.children = null;
        return newNode;
    }

    static newFolder(name: string): TreeNode {
        let newNode = new TreeNode();
        newNode.name = name;
        newNode.type = 'folder';
        newNode.children = [];
        return newNode;
    }

    addChild(node: TreeNode): void {
        if (this.type !== 'folder' || this.children === null) {
            throw new Error("Cannot add child to a file node");
        }
        this.children.push(node);
    }

    isFolder(): boolean {
        return this.type === 'folder';
    }
}