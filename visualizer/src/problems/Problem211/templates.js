// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a prefix tree (trie) with a depth-first search: addWord builds one node per letter, and search follows fixed letters while "." branches over every child.

const SIMILAR = [
  { number: 208, title: 'Implement Trie (Prefix Tree)', relation: 'variation_of', pattern: 'the same node-per-letter trie, but the query is an exact word or prefix with no wildcard branching' },
  { number: 212, title: 'Word Search II', relation: 'similar_to', pattern: 'a trie of dictionary words is used to prune a depth-first search over a grid' },
  { number: 648, title: 'Replace Words', relation: 'similar_to', pattern: 'a trie of roots lets each word be cut at its shortest matching prefix' },
];

const CODE = `class WordDictionary:
    def __init__(self):
        self.root = {}

    def addWord(self, word):
        node = self.root
        for char in word:
            if char not in node:
                node[char] = {}
            node = node[char]
        node['$'] = True

    def search(self, word):
        def dfs(idx, node):
            if idx == len(word):
                return '$' in node
            char = word[idx]
            if char == '.':
                for key, child in node.items():
                    if key != '$' and dfs(idx + 1, child):
                        return True
                return False
            if char in node:
                return dfs(idx + 1, node[char])
            return False
        return dfs(0, self.root)


if __name__ == '__main__':
    d = WordDictionary()
    d.addWord('bad')
    d.addWord('dad')
    d.addWord('mad')
    print(d.search('pad'))
    print(d.search('bad'))
    print(d.search('.ad'))
    print(d.search('b..'))
`;

export const template = {
  category: 'Trie',
  pattern: 'Prefix tree with wildcard depth-first search',
  templateName: 'trie-wildcard-dfs',
  title: 'Add and search word',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Exact or prefix query', text: 'Drop the wildcard branch and follow only fixed letters; a prefix query returns true once the path exists, without checking the end marker.' },
    { name: 'Wildcard alphabet', text: 'Keep the same dfs, but change which symbols count as wildcards, or let a wildcard match a fixed number of letters instead of one.' },
    { name: 'Counting words', text: 'Store a count at each end node instead of a flag, so the search can return how many stored words match the pattern.' },
  ],
  patterns: [
    { name: 'Shared prefixes', text: 'Words that begin the same way share nodes, so the structure stores each common prefix once.' },
    { name: 'Branch only on wildcards', text: 'A fixed letter has a single possible child, so only a wildcard forces the search to try several branches.' },
    { name: 'Stop at the first success', text: 'The dfs returns as soon as one branch reaches a word end, because one match is enough to answer true.' },
  ],
};
