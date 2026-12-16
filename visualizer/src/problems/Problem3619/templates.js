// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def count_islands(grid, k):\n    rows, cols = len(grid), len(grid[0])\n    seen = [[False] * cols for _ in range(rows)]\n    count = 0\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] == 0 or seen[r][c]:\n                continue\n            total = 0\n            stack = [(r, c)]\n            seen[r][c] = True\n            while stack:\n                y, x = stack.pop()\n                total += grid[y][x]\n                for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):\n                    if 0 <= ny < rows and 0 <= nx < cols and grid[ny][nx] != 0 and not seen[ny][nx]:\n                        seen[ny][nx] = True\n                        stack.append((ny, nx))\n            if total % k == 0:\n                count += 1\n    return count\n";

export const template = {
  category: "Graph",
  pattern: "Graph + Bit Manipulation",
  templateName: "count-islands-with-total-value-divisible-by-k",
  title: "Count Islands With Total Value Divisible by K",
  similarProblems: [
    { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'flood fill' },
    { number: 695, title: 'Max Area of Island', relation: 'similar_to', pattern: 'add up cell values per island' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Diagonal', text: 'Include diagonal neighbours.' },
    { name: 'Sum rule', text: 'Change divisibility to another test.' },
    { name: 'Iterative', text: 'Use a stack to avoid deep recursion.' },
  ],
  patterns: [{ name: 'Core idea', text: "Flood-fill each island of non-zero cells, add up its values, and count the islands whose total is divisible by k." }],
};
