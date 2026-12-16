// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: articulation points. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1192, title: "Critical Connections in a Network", relation: "variation_of", pattern: "discovery and low times find the bridges" },
  { number: 200, title: "Number of Islands", relation: "similar_to", pattern: "flood fill over the land cells" },
  { number: 1254, title: "Number of Closed Islands", relation: "similar_to", pattern: "grid traversal that tracks region shape" },
];

const CODE = "def min_days(grid):\n    rows, cols = len(grid), len(grid[0])\n    land = {(r, c) for r in range(rows) for c in range(cols) if grid[r][c] == 1}\n\n    def adjacent(cell):\n        r, c = cell\n        for nb in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):\n            if nb in land:\n                yield nb\n\n    seen = set()\n    islands = 0\n    for start in sorted(land):\n        if start in seen:\n            continue\n        islands += 1\n        seen.add(start)\n        stack = [start]\n        while stack:\n            cur = stack.pop()\n            for nb in adjacent(cur):\n                if nb not in seen:\n                    seen.add(nb)\n                    stack.append(nb)\n    if islands != 1:\n        return 0\n\n    disc = {}\n    low = {}\n    cuts = set()\n    timer = [0]\n\n    def dfs(u, parent):\n        timer[0] += 1\n        disc[u] = low[u] = timer[0]\n        children = 0\n        for v in adjacent(u):\n            if v == parent:\n                continue\n            if v in disc:\n                low[u] = min(low[u], disc[v])\n            else:\n                children += 1\n                dfs(v, u)\n                low[u] = min(low[u], low[v])\n                if parent is not None and low[v] >= disc[u]:\n                    cuts.add(u)\n        if parent is None and children > 1:\n            cuts.add(u)\n\n    dfs(min(land), None)\n    if cuts:\n        return 1\n    if len(land) == 1:\n        return 1\n    return 2\n";

export const template = {
  category: "Graph",
  pattern: "Articulation points",
  templateName: "articulation-cut-cells",
  title: "Minimum Number of Days to Disconnect Island",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "One island", text: "If the land is already split or empty, the answer is 0." },
    { name: "Cut cell", text: "A cell whose removal splits the island gives answer 1." },
    { name: "Two days", text: "Otherwise two days always suffice, so the answer is at most 2." },
  ],
  patterns: [
    { name: "Discovery and low", text: "Track discovery time and the lowest reachable time per cell." },
    { name: "Remove and recount", text: "Test a cell by removing it and counting islands." },
    { name: "Stack to avoid recursion", text: "An explicit stack keeps the traversal safe on large grids." },
  ],
};
