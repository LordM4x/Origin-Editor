export class TrieNode {
  children: Map<string, TrieNode> = new Map();
  isEndOfWord = false;
  words: string[] = []; // Store full identifiers here
}

export default class Trie {
  root = new TrieNode();

  insert(fullIdentifier: string) {
    const [, id] = fullIdentifier.split(":");
    let node = this.root;

    for (const char of id) {
      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode());
      }
      node = node.children.get(char)!;
    }

    node.isEndOfWord = true;
    node.words.push(fullIdentifier); // keep full name
  }

  startsWith(prefix: string): string[] {
    const results: string[] = [];
    let node = this.root;

    for (const char of prefix) {
      if (!node.children.has(char)) return [];
      node = node.children.get(char)!;
    }

    const depthFirstSearch = (n: TrieNode, path: string) => {
      if (n.isEndOfWord) results.push(...n.words);
      for (const [ch, child] of n.children.entries()) {
        depthFirstSearch(child, path + ch);
      }
    };

    depthFirstSearch(node, prefix);
    return results;
  }
}