// Reusable template: count right/down routes through a grid of free '.' and blocked '#' cells.
const code = `def count_paths(grid):
    if not grid or not grid[0]:
        return 0
    rows, cols = len(grid), len(grid[0])
    ways = [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != '.':
                continue
            if r == 0 and c == 0:
                ways[r][c] = 1
                continue
            up = ways[r - 1][c] if r > 0 else 0
            left = ways[r][c - 1] if c > 0 else 0
            ways[r][c] = up + left
    return ways[rows - 1][cols - 1]
`

export const template = {
  category: 'Dynamic programming',
  pattern: 'Grid route counting',
  templateName: 'grid-route-count',
  title: 'Grid route counting',
  similarProblems: [
    { number: '62', title: 'Unique Paths', relation: 'variation_of', pattern: 'Same right and down counting on an open m by n grid; the blocked-cell check is unnecessary.' },
    { number: '63', title: 'Unique Paths II', relation: 'similar_to', pattern: 'Same loop with obstacles: a blocked cell stores 0 and does not pass counts on.' },
    { number: '64', title: 'Minimum Path Sum', relation: 'similar_to', pattern: 'Same row-major loop, but each cell takes the minimum of its top and left neighbours plus its own cost.' },
    { number: '980', title: 'Unique Paths III', relation: 'similar_to', pattern: 'Route counting that must also visit every free cell, so it needs a search with backtracking instead of a single pass.' },
  ],
  code,
  commonChanges: [
    { name: 'Blocked cells', text: 'Store 0 (or skip) when a cell is blocked. Here the blocked symbol is "#".' },
    { name: 'Combine rule', text: 'Sum the top and left counts for routes; use min or max for best-value problems.' },
    { name: 'Modulus', text: 'Take the result modulo a prime when the statement asks for it, applied after each addition.' },
    { name: 'Start and end', text: 'Set the start cell to 1 only when it is free; a blocked end gives 0 automatically.' },
  ],
  patterns: [
    { name: 'Common for loop', text: 'Scan rows top to bottom and columns left to right. Every cell is processed after its top and left neighbours, so their counts are final.' },
    { name: 'Recursive call', text: 'Describe it as walk(r, c) = walk(r + 1, c) + walk(r, c + 1), with 0 for a blocked or out-of-range cell and 1 at the bottom-right cell. Memoise on (r, c) so each cell is solved once; the loop above is the same recurrence in bottom-up order.' },
    { name: 'Index checks (i + 1, i - 1)', text: 'Look back with r - 1 and c - 1 only after checking r > 0 and c > 0. Looking forward uses r + 1 and c + 1, which must stay below rows and cols.' },
    { name: 'Null checks', text: 'Return 0 when the grid is empty or the first row is empty, before any index is read.' },
    { name: 'Fallback', text: 'When the target cell is blocked or unreachable, the table holds 0 there, so the answer is 0 without a special case.' },
  ],
}
