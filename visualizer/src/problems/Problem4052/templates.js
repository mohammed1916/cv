// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the grid shift: move each row and each column by its offset, wrapping around.

const SIMILAR = [
  { number: 1260, title: 'Shift 2D Grid', relation: 'variation_of', pattern: 'shift cells of a grid with wrap-around' },
  { number: 189, title: 'Rotate Array', relation: 'similar_to', pattern: 'rotation by an offset with modulo' },
];

const CODE = `def shift_grid(grid, row_shift, col_shift):
    n = len(grid)
    out = [[0] * n for _ in range(n)]
    for r in range(n):
        for c in range(n):
            nr = (r + row_shift[c]) % n
            nc = (c + col_shift[r]) % n
            out[nr][nc] = grid[r][c]
    return out
`;

export const template = {
  category: 'Matrices',
  pattern: 'Shift with wrap-around',
  templateName: 'grid-wrap-shift',
  title: 'Cyclically shift rows and columns',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Shift rule', text: 'Change the offset each row or column receives.' },
    { name: 'Direction', text: 'Subtract the offset to shift the other way.' },
    { name: 'Rectangular', text: 'Use the row and column counts separately for a non-square grid.' },
  ],
  patterns: [
    { name: 'Modulo wrap', text: 'Modulo keeps the new index inside the grid.' },
    { name: 'Write to new grid', text: 'Writing to a fresh grid avoids overwriting values still needed.' },
    { name: 'One pass', text: 'Each cell moves once.' },
  ],
};
