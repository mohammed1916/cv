// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def longest_v_shaped(grid):\n    rows, cols = len(grid), len(grid[0])\n    dirs = [(1, 1), (1, -1), (-1, -1), (-1, 1)]\n    other = {2: 0, 0: 2}\n    memo = {}\n\n    def inside(r, c):\n        return 0 <= r < rows and 0 <= c < cols\n\n    def walk(r, c, d, can_turn, want):\n        key = (r, c, d, can_turn, want)\n        if key in memo:\n            return memo[key]\n        answer = 0\n        dr, dc = dirs[d]\n        if inside(r + dr, c + dc) and grid[r + dr][c + dc] == want:\n            answer = max(answer, 1 + walk(r + dr, c + dc, d, can_turn, other[want]))\n        if can_turn:\n            nd = (d + 1) % 4\n            tr, tc = dirs[nd]\n            if inside(r + tr, c + tc) and grid[r + tr][c + tc] == want:\n                answer = max(answer, 1 + walk(r + tr, c + tc, nd, False, other[want]))\n        memo[key] = answer\n        return answer\n\n    best = 0\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] == 1:\n                for d in range(4):\n                    best = max(best, 1 + walk(r, c, d, True, 2))\n    return best\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Dynamic Programming",
  templateName: "length-of-longest-v-shaped-diagonal-segment",
  title: "Length of Longest V-Shaped Diagonal Segment",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Follow diagonals that read 1, 2, 0, 2, 0 with at most one clockwise turn, and memoize the walk from each cell." }],
};
