// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is grid backtracking driven by a prefix trie: walk the grid depth-first, follow the trie
// alongside the path, and abandon any branch whose letters are not a prefix of a stored word.

const SIMILAR = [
  { number: 79, title: 'Word Search', relation: 'variation_of', pattern: 'the same grid DFS, but for a single word instead of a trie of many' },
  { number: 208, title: 'Implement Trie (Prefix Tree)', relation: 'similar_to', pattern: 'the trie structure and its prefix walk, without the grid search' },
  { number: 648, title: 'Replace Words', relation: 'similar_to', pattern: 'a trie of roots used for prefix matching over a list of strings' },
];

const CODE = `def find_words(board, words):
    trie = {}
    for word in words:
        node = trie
        for char in word:
            node = node.setdefault(char, {})
        node['$'] = word
    board = [list(row) for row in board]
    rows, cols = len(board), len(board[0])
    found = []
    def dfs(i, j, node):
        char = board[i][j]
        if char not in node:
            return
        child = node[char]
        if '$' in child:
            found.append(child.pop('$'))
        board[i][j] = '#'
        for di, dj in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            ni, nj = i + di, j + dj
            if 0 <= ni < rows and 0 <= nj < cols and board[ni][nj] != '#':
                dfs(ni, nj, child)
        board[i][j] = char
    for i in range(rows):
        for j in range(cols):
            dfs(i, j, trie)
    return found
`;

export const template = {
  category: 'Backtracking',
  pattern: 'Trie-guided grid DFS with visited marks',
  templateName: 'trie-grid-backtracking',
  title: 'Word search II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Single target word', text: 'Drop the trie and search for one string: the DFS keeps only an index into that string, and the branch stops when a letter differs.' },
    { name: 'Diagonal or extra moves', text: 'Change the direction list to include diagonals or other offsets; the trie walk and the visited mark stay the same.' },
    { name: 'Return the count or the path', text: 'Count found words instead of collecting them, or record the cell list of each hit; the stored word at a trie end decides what is reported.' },
  ],
  patterns: [
    { name: 'Prune by prefix', text: 'A branch continues only while its letters are a child in the trie, so most grid paths stop after one or two letters.' },
    { name: 'Mark, then restore', text: 'A cell is blocked while it is on the current path and restored on return, so every path may reuse it later.' },
    { name: 'Clear after reporting', text: 'Removing a word from its trie end after it is found prevents the same word being reported from a second start cell.' },
  ],
};
