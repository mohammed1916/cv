const templateCode = `def count_routes(grid):
    # Null and empty check: no grid, or no rows or columns, has no route.
    if not grid or not grid[0]:
        return 0
    m, n = len(grid), len(grid[0])
    ways = [[0] * n for _ in range(m)]
    for r in range(m):                          # outer loop: rows, top to bottom
        for c in range(n):                      # inner loop: columns, left to right
            if grid[r][c] == '#':               # blocked cell: no route ends here
                continue
            if r == 0 and c == 0:               # start: one route, standing on it
                ways[r][c] = 1
                continue
            up = ways[r - 1][c] if r > 0 else 0    # index check: i - 1 only when it exists
            left = ways[r][c - 1] if c > 0 else 0
            ways[r][c] = up + left              # combine the two neighbours
    # Fallback: a blocked corner leaves ways at 0, which is the correct answer.
    return ways[m - 1][n - 1]
`

export const template = {
  category: 'Dynamic programming',
  pattern: 'Grid path counting',
  templateName: 'grid-up-plus-left-table',
  title: 'Grid path counting (right and down)',
  similarProblems: [
    { number: 62, title: 'Unique Paths', relation: 'variation_of', pattern: 'Count right-and-down routes in an empty m by n grid with the same up-plus-left table.' },
    { number: 63, title: 'Unique Paths II', relation: 'similar_to', pattern: 'Same table, with blocked cells that carry zero routes.' },
    { number: 64, title: 'Minimum Path Sum', relation: 'similar_to', pattern: 'Same sweep order and index checks, but combine with min and add the cell value.' },
  ],
  code: templateCode,
  commonChanges: [
    { name: 'Blocked cell', text: 'Set ways to 0 (or skip it) when the cell is blocked. Start and end can also be blocked, so check the fallback value.' },
    { name: 'Combine step', text: 'Replace up + left with min(up, left) + cell value for minimum-path problems, or keep the sum for counts.' },
    { name: 'Directions', text: 'Change the sweep order when moves go in other directions, so each cell reads only neighbours already computed.' },
    { name: 'Modular answer', text: 'Apply a modulus after each addition when the count is large.' },
  ],
  patterns: [
    { name: 'Common for loop', text: 'Nested loops over rows then columns, in the order that makes every neighbour ready before it is read.' },
    { name: 'Recursive call', text: 'Describe it as ways(r, c) = ways(r - 1, c) + ways(r, c - 1), with ways(0, 0) = 1 and blocked cells returning 0. Memoise on (r, c) so each cell is computed once. The loop above is the same recurrence written bottom-up.' },
    { name: 'Index checks (i + 1, i - 1)', text: 'Read i - 1 only when i > 0 and i + 1 only when i + 1 < length; otherwise treat the missing neighbour as 0.' },
    { name: 'Null checks', text: 'Return 0 when the grid is missing, has no rows, or has no columns, before any index is read.' },
    { name: 'Fallback', text: 'Return 0 for an impossible grid; the table already holds 0 at every cell that no route reaches.' },
  ],
}
