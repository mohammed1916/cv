// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the largest-square scan: find the largest all-one square side, then pair squares that do not overlap.

const SIMILAR = [
  { number: 221, title: 'Maximal Square', relation: 'similar_to', pattern: 'largest all-one square with a DP table' },
  { number: 1277, title: 'Count Square Submatrices with All Ones', relation: 'similar_to', pattern: 'square sizes from neighbour tables' },
];

const CODE = `def largest_two_disjoint_squares(grid):
    rows, cols = len(grid), len(grid[0])
    best = 0
    for r in range(rows):
        for c in range(cols):
            for side in range(1, min(rows - r, cols - c) + 1):
                ok = all(grid[r + i][c + j] == 1 for i in range(side) for j in range(side))
                if ok:
                    best = max(best, side * side)
    return best
`;

export const template = {
  category: 'Matrices',
  pattern: 'Largest square of ones',
  templateName: 'largest-square-scan',
  title: 'Largest area of two disjoint squares',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count', text: 'Change how many squares are chosen.' },
    { name: 'Disjoint', text: 'Check that chosen squares do not share a cell.' },
    { name: 'Shape', text: 'Change the square test to another shape.' },
  ],
  patterns: [
    { name: 'Side from large', text: 'Try the biggest side first so the scan can stop early.' },
    { name: 'Corner check', text: 'Test every cell of a candidate square.' },
    { name: 'Best value', text: 'Keep the largest area found.' },
  ],
};
