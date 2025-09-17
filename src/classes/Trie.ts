class TrieNode {
  children: Map<string, TrieNode> = new Map();
  isEndOfWord: boolean = false;
}

class Trie {
  root = new TrieNode();

  insert(word: string) {
    let node = this.root;
    for (const char of word) {
      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode());
      }
      node = node.children.get(char)!;
    }
    node.isEndOfWord = true;
  }

  searchPrefix(prefix: string): boolean {
    let node = this.root;
    for (const char of prefix) {
      if (!node.children.has(char)) return false;
      node = node.children.get(char)!;
    }
    return true;
  }

  startsWith(prefix: string): string[] {
    const results: string[] = [];
    let node = this.root;

    for (const char of prefix) {
      if (!node.children.has(char)) return [];
      node = node.children.get(char)!;
    }

    const depthFirstSearch = (n: TrieNode, path: string) => {
      if (n.isEndOfWord) results.push(path);
      for (const [ch, child] of n.children.entries()) {
        depthFirstSearch(child, path + ch);
      }
    };

    depthFirstSearch(node, prefix);
    return results;
  }
}
