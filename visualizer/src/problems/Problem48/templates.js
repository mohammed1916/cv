// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the in-place two-pass method for square grids: transpose across the main diagonal, then reverse each row.

const SIMILAR = [
  { number: 867, title: 'Transpose Matrix', relation: 'variation_of', pattern: 'the first pass alone: swap each cell with its mirror across the diagonal' },
  { number: 54, title: 'Spiral Matrix', relation: 'similar_to', pattern: 'walk the same grid in a fixed order and track which cells are already visited' },
  { number: 73, title: 'Set Matrix Zeroes', relation: 'similar_to', pattern: 'update a grid in place, using its own border cells to record what must change' },
];

const CODE = `def rotate(matrix):
    n = len(matrix)
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    for row in matrix:
        row.reverse()
`;

export const template = {
  category: 'Matrix',
  pattern: 'Rotate in place by transpose then reverse',
  templateName: 'transpose-then-reverse',
  title: 'Rotate image',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction', text: 'A counterclockwise turn reverses the columns instead of the rows, while the transpose stays the same.' },
    { name: 'Non-square grid', text: 'A transpose changes the shape, so the in-place swap no longer applies and a new grid of size columns by rows is needed.' },
    { name: 'Extra output', text: 'If the caller needs the original grid too, copy the matrix first; the two passes then run on the copy.' },
  ],
  patterns: [
    { name: 'Compose two simple moves', text: 'A rotation is a transpose followed by a row reversal, and each move is easy to check on its own.' },
    { name: 'Swap only one triangle', text: 'Looping over j from i + 1 swaps each mirror pair exactly once and leaves the diagonal fixed.' },
    { name: 'Reverse rows after the swap', text: 'Reversing each row after the transpose puts the values in their clockwise positions without any extra storage.' },
  ],
};
