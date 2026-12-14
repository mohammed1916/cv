// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def contains_cycle(grid):\n    rows = len(grid)\n    cols = len(grid[0])\n    parent = list(range(rows * cols))\n\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n\n    for r in range(rows):\n        for c in range(cols):\n            for dr, dc in ((0, 1), (1, 0)):\n                nr = r + dr\n                nc = c + dc\n                if nr < rows and nc < cols and grid[nr][nc] == grid[r][c]:\n                    a = find(r * cols + c)\n                    b = find(nr * cols + nc)\n                    if a == b:\n                        return True\n                    parent[a] = b\n    return False\n";

export const template = {
  category: "Linked List",
  pattern: "Linked List",
  templateName: "detect-cycles-in-2d-grid",
  title: "Detect Cycles in 2D Grid",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Join neighbouring cells that hold the same letter in a union-find; a join between two cells already in one set closes a cycle." }],
};
