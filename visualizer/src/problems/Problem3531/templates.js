// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a row and column scan: a building is covered when it has a neighbour in all four directions.

const SIMILAR = [
  { number: 42, title: 'Trapping Rain Water', relation: 'similar_to', pattern: 'scan from each side and keep the best bound' },
  { number: 1352, title: 'Product of the Last K Numbers', relation: 'similar_to', pattern: 'precompute the best value from each side' },
];

const CODE = `def count_covered(n, buildings):
    rows = {}
    cols = {}
    for x, y in buildings:
        rows.setdefault(x, []).append(y)
        cols.setdefault(y, []).append(x)
    count = 0
    for x, y in buildings:
        ys = rows[x]
        xs = cols[y]
        left = any(v < y for v in ys)
        right = any(v > y for v in ys)
        up = any(u < x for u in xs)
        down = any(u > x for u in xs)
        if left and right and up and down:
            count += 1
    return count
`;

export const template = {
  category: 'Hash Table',
  pattern: 'Check four sides by row and column',
  templateName: 'four-side-cover',
  title: 'Count buildings surrounded on all four sides',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Sides', text: 'Change the four checks when the cover rule uses fewer sides.' },
    { name: 'Speed', text: 'Keep only the min and max per row and column for a faster check.' },
    { name: 'Coordinates', text: 'Change the coordinate keys when the grid is not zero-based.' },
  ],
  patterns: [
    { name: 'Bounds per line', text: 'A building is covered when it has a neighbour on both sides in its row and column.' },
    { name: 'Group by line', text: 'Buildings are grouped by row and by column before the checks.' },
  ],
};
