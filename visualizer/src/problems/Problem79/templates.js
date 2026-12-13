// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the grid backtracking search: try each start cell, extend a path one
// neighbour at a time, mark cells while they are on the path, and unmark them when a branch fails.

const SIMILAR = [
  { number: 212, title: 'Word Search II', relation: 'variation_of', pattern: 'the same grid walk, but many words share one trie so the search runs once' },
  { number: 1219, title: 'Path with Maximum Gold', relation: 'similar_to', pattern: 'a DFS from every cell that marks cells on the path and unmarks them on return' },
  { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'build a candidate one choice at a time, mark used items, and undo the mark when backing out' },
];

const CODE = `def exist(board, word):
    rows, cols = len(board), len(board[0])
    used = [[False] * cols for _ in range(rows)]

    def dfs(r, c, i):
        if r < 0 or r >= rows or c < 0 or c >= cols:
            return False
        if used[r][c] or board[r][c] != word[i]:
            return False
        if i == len(word) - 1:
            return True
        used[r][c] = True
        for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            if dfs(r + dr, c + dc, i + 1):
                return True
        used[r][c] = False
        return False

    for r in range(rows):
        for c in range(cols):
            if dfs(r, c, 0):
                return True
    return False
`;

export const template = {
  category: 'Backtracking',
  pattern: 'Grid DFS with mark and unmark',
  templateName: 'grid-backtracking-search',
  title: 'Word search',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Multiple words', text: 'To search for many words, store them in a prefix tree and let the same walk follow tree branches, so shared prefixes are explored only once.' },
    { name: 'Maximise instead of exist', text: 'Replace the early return on success with a running best value, and keep exploring every branch to compare totals.' },
    { name: 'Allowed moves', text: 'Change the direction list (for example to eight neighbours) and the rest of the walk stays the same.' },
  ],
  patterns: [
    { name: 'Mark while on the path', text: 'A cell is marked before its neighbours are explored, so no single path can reuse it.' },
    { name: 'Unmark on failure', text: 'When every neighbour fails, the mark is removed so other branches can use the cell again.' },
    { name: 'Stop at the first success', text: 'Returning true as soon as the last letter matches avoids exploring branches that no longer matter.' },
  ],
};
