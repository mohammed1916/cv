// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the running minimum over a grid: track the smallest value seen so far to the top and left of each cell.

const SIMILAR = [
  { number: 121, title: 'Best Time to Buy and Sell Stock', relation: 'similar_to', pattern: 'track the smallest value seen so far and the best gain' },
];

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
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction', text: 'Change which neighbours a cell may come from.' },
    { name: 'Score', text: 'Change the gain formula when the score is not a difference.' },
  ],
  patterns: [
    { name: 'Best prior', text: 'Each cell only needs the smallest value that can reach it.' },
    { name: 'Gain from prior min', text: 'The best gain at a cell is its value minus that prior minimum.' },
  ],
};
