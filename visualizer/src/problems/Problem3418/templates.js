// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: grid path with a cost budget. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 64, title: "Minimum Path Sum", relation: "similar_to", pattern: "best path over a grid" },
  { number: 62, title: "Unique Paths", relation: "similar_to", pattern: "grid paths by dynamic programming" },
];

const CODE = "def max_money(coins):\n    m, n = len(coins), len(coins[0])\n    best = [[[None] * 3 for _ in range(n)] for _ in range(m)]\n    best[0][0][0] = coins[0][0]\n    if coins[0][0] < 0:\n        best[0][0][1] = 0\n    for r in range(m):\n        for c in range(n):\n            if r == 0 and c == 0:\n                continue\n            v = coins[r][c]\n            sources = []\n            if r > 0:\n                sources.append(best[r - 1][c])\n            if c > 0:\n                sources.append(best[r][c - 1])\n            for src in sources:\n                for j in range(3):\n                    if src[j] is None:\n                        continue\n                    take = src[j] + v\n                    if best[r][c][j] is None or take > best[r][c][j]:\n                        best[r][c][j] = take\n                    if v < 0 and j < 2:\n                        skip = src[j]\n                        if best[r][c][j + 1] is None or skip > best[r][c][j + 1]:\n                            best[r][c][j + 1] = skip\n    return max(x for x in best[m - 1][n - 1] if x is not None)\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Grid path with a cost budget",
  templateName: "grid-path-money",
  title: "Maximum Amount of Money Robot Can Earn",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Path", text: "The robot moves right or down." },
    { name: "Money", text: "Each cell gives or takes money." },
    { name: "Limit", text: "A limited number of neutralised cells is allowed." },
  ],
  patterns: [
    { name: "State by budget", text: "Track the best value at each cell and used count." },
    { name: "Max over moves", text: "Take the better of coming from above or left." },
  ],
};
