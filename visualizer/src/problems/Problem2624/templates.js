// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a zigzag fill: walk the matrix in a fixed order, placing values into a grid of given shape.

const SIMILAR = [
  { number: 54, title: 'Spiral Matrix', relation: 'similar_to', pattern: 'walk a grid in a fixed order' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'shares the same core scan or search' },
];

const CODE = `def snail(arr, rows, cols):
    if len(arr) != rows * cols:
        return []
    grid = [[0] * cols for _ in range(rows)]
    for k, value in enumerate(arr):
        r, c = k % rows, k // rows
        if c % 2 == 1:
            r = rows - 1 - r         # odd columns run upward
        grid[r][c] = value
    return grid
`;

export const template = {
  category: 'Arrays',
  pattern: 'Ordered grid fill',
  templateName: 'snake-order-fill',
  title: 'Snail traversal',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Fill order', text: 'Change the mapping from index to cell when the walk changes direction.' },
    { name: 'Shape check', text: 'Return an empty result when the length does not match the shape.' },
  ],
  patterns: [
    { name: 'Index to cell', text: 'Map each flat index to a row and column with arithmetic.' },
    { name: 'Alternate direction', text: 'Reverse the direction on alternate columns.' },
  ],
};
