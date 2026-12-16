// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the grid DP method: fill a table from the start corner, carrying the best sum into each cell.

const SIMILAR = [
  { number: 64, title: 'Minimum Path Sum', relation: 'variation_of', pattern: 'best sum to each cell from the top and left' },
  { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'paths on a grid built from neighbours' },
];

const CODE = `def max_shared_path_sum(grid):
    rows, cols = len(grid), len(grid[0])
    NEG = float("-inf")
    best = [[NEG] * cols for _ in range(rows)]
    best[0][0] = grid[0][0]
    for r in range(rows):
        for c in range(cols):
            if r == 0 and c == 0:
                continue
            from_up = best[r - 1][c] if r > 0 else NEG
            from_left = best[r][c - 1] if c > 0 else NEG
            best[r][c] = max(from_up, from_left) + grid[r][c]
    return best[rows - 1][cols - 1]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Grid path table',
  templateName: 'grid-path-dp',
  title: 'Maximum shared path sum in a grid',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Moves', text: 'Change the allowed neighbours to match the moves in the task.' },
    { name: 'Start and end', text: 'Move the corners used as the starting and ending cells.' },
    { name: 'Blocked cells', text: 'Mark blocked cells as negative infinity so no path uses them.' },
  ],
  patterns: [
    { name: 'Table order', text: 'Fill cells in an order where dependencies are already known.' },
    { name: 'Max of predecessors', text: 'Each cell takes the best value from its allowed predecessors.' },
    { name: 'Sentinel', text: 'Use negative infinity for unreachable cells so they never win.' },
  ],
};
