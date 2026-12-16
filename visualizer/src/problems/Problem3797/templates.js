// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: count routes in a grid. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 62, title: "Unique Paths", relation: "similar_to", pattern: "grid paths by dynamic programming" },
  { number: 980, title: "Unique Paths III", relation: "similar_to", pattern: "paths with constraints" },
];

const CODE = "def count_routes(grid, d):\n    MOD = 1000000007\n    rows = len(grid)\n    cols = len(grid[0])\n    reach = 0\n    while (reach + 1) * (reach + 1) + 1 <= d * d:\n        reach += 1\n    ways = [0] * cols\n    for c in range(cols):\n        if grid[rows - 1][c] == '.':\n            ways[c] = 1\n    for r in range(rows - 1, -1, -1):\n        prefix = [0]\n        for c in range(cols):\n            prefix.append((prefix[-1] + ways[c]) % MOD)\n        side = [0] * cols\n        for c in range(cols):\n            if grid[r][c] != '.':\n                continue\n            lo = max(0, c - d)\n            hi = min(cols, c + d + 1)\n            side[c] = (prefix[hi] - prefix[lo] - ways[c]) % MOD\n        if r == 0:\n            return sum(ways[c] + side[c] for c in range(cols)) % MOD\n        both = [(ways[c] + side[c]) % MOD for c in range(cols)]\n        pre = [0]\n        for c in range(cols):\n            pre.append((pre[-1] + both[c]) % MOD)\n        nxt = [0] * cols\n        for c in range(cols):\n            if grid[r - 1][c] != '.':\n                continue\n            lo = max(0, c - reach)\n            hi = min(cols, c + reach + 1)\n            nxt[c] = (pre[hi] - pre[lo]) % MOD\n        ways = nxt\n    return 0\n";

export const template = {
  category: "Graph",
  pattern: "Count routes in a grid",
  templateName: "count-routes-grid",
  title: "Count Routes to Climb a Rectangular Grid",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Route", text: "A route moves up, down, left or right." },
    { name: "Blocked", text: "Some cells cannot be entered." },
    { name: "Count", text: "Count routes modulo the limit." },
  ],
  patterns: [
    { name: "Grid DP", text: "Count routes into each cell." },
    { name: "Skip blocked", text: "Blocked cells contribute zero." },
  ],
};
