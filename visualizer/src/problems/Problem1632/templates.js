// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Equal-value groups with union find.
const CODE = "def rank_transform(matrix):\n    rows, cols = len(matrix), len(matrix[0])\n    rank = [[0] * cols for _ in range(rows)]\n    row_max, col_max = [0] * rows, [0] * cols\n    cells = sorted((matrix[r][c], r, c) for r in range(rows) for c in range(cols))\n    i = 0\n    while i < len(cells):\n        j = i\n        while j < len(cells) and cells[j][0] == cells[i][0]:\n            j += 1\n        group = cells[i:j]\n        parent = {}\n        def find(x):\n            parent.setdefault(x, x)\n            while parent[x] != x:\n                x = parent[x]\n            return x\n        for _, r, c in group:\n            parent[find((\"r\", r))] = find((\"c\", c))\n        best = {}\n        for _, r, c in group:\n            root = find((\"r\", r))\n            best[root] = max(best.get(root, 0), row_max[r], col_max[c])\n        for _, r, c in group:\n            value = best[find((\"r\", r))] + 1\n            rank[r][c] = value\n            row_max[r] = col_max[c] = max(row_max[r], value, col_max[c])\n        i = j\n    return rank\n";

export const template = {
  category: 'Matrix',
  pattern: 'Equal-value groups with union find',
  templateName: 'rank-union-groups',
  title: 'Rank transform of a matrix',
  similarProblems: [
    { number: 1331, title: 'Rank Transform of an Array', relation: 'similar_to', pattern: 'assign dense ranks in sorted order' },
    { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'union find over linked items' },
    { number: 721, title: 'Accounts Merge', relation: 'general_pattern', pattern: 'union-find to merge groups sharing a key' },
  ],
  code: CODE,
  commonChanges: [
    { name: "Dense ranks", text: "Each rank is one above the largest rank already used in its row or column." },
    { name: "Equal values", text: "Cells with the same value share one rank when they are linked." },
    { name: "Single row", text: "A one-row matrix only needs the row maximum." },
  ],
  patterns: [
    { name: "Sort first", text: "Process smaller values before larger ones." },
    { name: "Group ties", text: "Handle equal values together so links are not missed." },
    { name: "Track maxima", text: "Keep the largest rank seen per row and column." },
  ],
};
