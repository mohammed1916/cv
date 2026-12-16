// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a path DP over a grid: count paths whose XOR matches the target, keeping a table of XOR values per cell.

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Grid paths with XOR state',
  templateName: 'grid-xor-path-dp',
  title: 'Count paths with the given XOR value',
  similarProblems: [
    { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'count paths with a DP over cells' },
    { number: 980, title: 'Unique Paths III', relation: 'similar_to', pattern: 'path state over cells' },
  ],
  code: `from collections import defaultdict

def count_xor_paths(grid, target):
    rows, cols = len(grid), len(grid[0])
    # dp[r][c] maps an XOR value to the number of paths reaching (r, c) with it
    dp = [[defaultdict(int) for _ in range(cols)] for _ in range(rows)]
    dp[0][0][grid[0][0]] = 1
    for r in range(rows):
        for c in range(cols):
            if r == 0 and c == 0:
                continue
            for src in ((r - 1, c), (r, c - 1)):
                sr, sc = src
                if sr >= 0 and sc >= 0:
                    for x, cnt in dp[sr][sc].items():
                        dp[r][c][x ^ grid[r][c]] += cnt
    return dp[rows - 1][cols - 1][target]
`,
  commonChanges: [
    { name: 'Moves', text: 'Change the allowed moves; the XOR state per cell stays.' },
  ],
  patterns: [
    { name: 'XOR state', text: 'Store counts per XOR value so one table answers every target.' },
  ],
};
