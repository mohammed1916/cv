// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix-tree method: one node per letter, a flag on the node where a stored word ends.

const SIMILAR = [
  { number: 211, title: 'Design Add and Search Words Data Structure', relation: 'variation_of', pattern: 'the same trie, plus a wildcard letter that may match any child during search' },
  { number: 212, title: 'Word Search II', relation: 'similar_to', pattern: 'build a trie of the target words so the grid search prunes paths that no word can follow' },
  { number: 648, title: 'Replace Words', relation: 'similar_to', pattern: 'store the roots in a trie and return the shortest stored prefix of each word' },
];

const CODE = `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def _find(self, prefix):
        node = self.root
        for ch in prefix:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node

    def search(self, word):
        node = self._find(word)
        return node is not None and node.is_end

    def startsWith(self, prefix):
        return self._find(prefix) is not None
`;

export const template = {
  category: 'Trie',
  pattern: 'Prefix tree with an end-of-word flag',
  templateName: 'prefix-tree-end-flag',
  title: 'Implement Trie (Prefix Tree)',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Wildcard letters', text: 'When a query letter may match any child, search becomes a depth-first search that tries every child at that position.' },
    { name: 'Extra data per node', text: 'Store a count, a value or a list of words on each node when queries need more than a yes or no answer.' },
    { name: 'Deletion', text: 'Remove the end flag first; prune nodes with no children and no other word passing through them on the way back up.' },
  ],
  patterns: [
    { name: 'One node per letter', text: 'A path from the root spells a prefix, so every prefix query becomes a walk that costs one step per letter.' },
    { name: 'Flag, not existence', text: 'A node can exist only because a longer word passes through it, so search checks a separate end flag before answering yes.' },
    { name: 'Create on insert only', text: 'Insert is the only operation that adds nodes; search and startsWith read the structure and never change it.' },
  ],
};
