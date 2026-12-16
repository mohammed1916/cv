// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the neighbourhood scan: a cell counts when it is larger than every cell around it.

const SIMILAR = [
  { number: 2373, title: 'Largest Local Values in a Matrix', relation: 'variation_of', pattern: 'take the maximum over each 3 by 3 window' },
  { number: 1901, title: 'Find a Peak Element II', relation: 'similar_to', pattern: 'a cell larger than its neighbours' },
];

const CODE = `def count_local_maxima(grid):
    rows, cols = len(grid), len(grid[0])
    count = 0
    for r in range(rows):
        for c in range(cols):
            best = True
            for dr in (-1, 0, 1):
                for dc in (-1, 0, 1):
                    if dr == 0 and dc == 0:
                        continue
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] >= grid[r][c]:
                        best = False
            if best:
                count += 1
    return count
`;

export const template = {
  category: 'Matrices',
  pattern: 'Neighbourhood check',
  templateName: 'grid-neighbour-scan',
  title: 'Count local maximum cells',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window size', text: 'Widen the offset loops for a larger neighbourhood.' },
    { name: 'Strict or loose', text: 'Use greater than or equal to for a non-strict maximum.' },
    { name: 'Edges', text: 'Decide whether border cells may count when a neighbour is missing.' },
  ],
  patterns: [
    { name: 'Window scan', text: 'Check each cell against its neighbours in a fixed pattern.' },
    { name: 'Bounds check', text: 'Skip neighbours outside the grid instead of wrapping.' },
    { name: 'Early break', text: 'Stop as soon as a larger neighbour is found.' },
  ],
};
