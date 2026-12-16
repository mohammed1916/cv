// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Union-find on equal neighbours.
const CODE = "def contains_cycle(grid):\n    rows = len(grid)\n    cols = len(grid[0])\n    parent = list(range(rows * cols))\n\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n\n    for r in range(rows):\n        for c in range(cols):\n            for dr, dc in ((0, 1), (1, 0)):\n                nr = r + dr\n                nc = c + dc\n                if nr < rows and nc < cols and grid[nr][nc] == grid[r][c]:\n                    a = find(r * cols + c)\n                    b = find(nr * cols + nc)\n                    if a == b:\n                        return True\n                    parent[a] = b\n    return False\n";

export const template = {
  category: 'Graph',
  pattern: 'Union-find on equal neighbours',
  templateName: 'detect-cycles-in-2d-grid',
  title: 'Detect Cycles in 2D Grid',
  similarProblems: [
    { number: 684, title: 'Redundant Connection', relation: 'variation_of', pattern: 'union-find where an edge inside one set closes a cycle' },
    { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'group neighbouring grid cells' },
    { number: 261, title: 'Graph Valid Tree', relation: 'general_pattern', pattern: 'detect a cycle while joining nodes' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Same-value test', text: 'Replace the equal-letter test with another neighbour rule, such as a height difference.' },
    { name: 'Eight neighbours', text: 'Add the diagonals, but then a diagonal join can also form a tiny cycle.' },
    { name: 'Depth-first alternative', text: 'Run a search that tracks the parent cell and report a cycle when a visited non-parent neighbour appears.' },
  ],
  patterns: [
    { name: 'Look right and down', text: 'Joining only to the right and down covers every pair of neighbours once.' },
    { name: 'Same root means cycle', text: 'If the two cells already share a root, the new link closes a loop.' },
    { name: 'Length at least four', text: 'A grid cycle needs at least four cells, which the shape forces.' },
  ],
};
