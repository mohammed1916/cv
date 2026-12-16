// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a longest path in a DAG: memoise the longest increasing path that starts at each cell.

export const template = {
  category: 'Graph',
  pattern: 'Longest path with memoised DFS',
  templateName: 'grid-longest-path-memo',
  title: 'Length of the longest increasing path',
  similarProblems: [
    { number: 329, title: 'Longest Increasing Path in a Matrix', relation: 'variation_of', pattern: 'the same memoised search over neighbours' },
    { number: 300, title: 'Longest Increasing Subsequence', relation: 'similar_to', pattern: 'longest increasing chain' },
  ],
  code: `def longest_increasing_path(grid, start):
    rows, cols = len(grid), len(grid[0])
    memo = {}

    def walk(r, c):
        if (r, c) in memo:
            return memo[(r, c)]
        best = 1
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] > grid[r][c]:
                best = max(best, 1 + walk(nr, nc))
        memo[(r, c)] = best
        return best

    return walk(*start)
`,
  commonChanges: [
    { name: 'Direction', text: 'Change the comparison to decreasing values for a longest decreasing path.' },
  ],
  patterns: [
    { name: 'Memoised DFS', text: 'Each cell has one answer, so caching it keeps the search linear in cells.' },
  ],
};
