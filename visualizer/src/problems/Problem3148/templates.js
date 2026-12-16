// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `def max_score(grid):
    rows, cols = len(grid), len(grid[0])
    best = float("-inf")
    smallest = [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            if r == 0 and c == 0:
                smallest[r][c] = grid[r][c]
                continue
            prev = []
            if r > 0:
                prev.append(smallest[r - 1][c])
            if c > 0:
                prev.append(smallest[r][c - 1])
            if prev:
                best = max(best, grid[r][c] - min(prev))
            smallest[r][c] = min(grid[r][c], *prev) if prev else grid[r][c]
    return best
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Running minimum on a grid',
  templateName: 'grid-running-minimum',
  title: 'Maximum difference score in a grid',
  similarProblems: [
    { number: 121, title: 'Best Time to Buy and Sell Stock', relation: 'similar_to', pattern: 'track the smallest value seen so far' },
    { number: 64, title: 'Minimum Path Sum', relation: 'similar_to', pattern: 'grid DP moving right or down' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'One move at least', text: 'The path needs at least one move, so do not use the same cell as the start.' },
    { name: 'Maximum start', text: 'To minimise the score, track the largest earlier value.' },
  ],
  patterns: [
    { name: 'Best start so far', text: 'For each cell, store the smallest value reachable from above or the left.' },
    { name: 'Score', text: 'The score at a cell is its value minus that minimum.' },
  ],
};
