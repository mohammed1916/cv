// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the border-first flood fill: mark every O connected to the edge as safe, then flip what is left.

const SIMILAR = [
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'flood fill from each unvisited land cell and count the components' },
  { number: 695, title: 'Max Area of Island', relation: 'variation_of', pattern: 'the same flood fill, but it returns the size of each region instead of marking it' },
  { number: 417, title: 'Pacific Atlantic Water Flow', relation: 'similar_to', pattern: 'flood inward from the border cells of each side, then intersect the reached sets' },
];

const CODE = `def solve(board):
    if not board or not board[0]:
        return
    rows, cols = len(board), len(board[0])
    safe = set()
    stack = []
    for r in range(rows):
        for c in range(cols):
            on_edge = r in (0, rows - 1) or c in (0, cols - 1)
            if on_edge and board[r][c] == "O":
                safe.add((r, c))
                stack.append((r, c))
    while stack:
        r, c = stack.pop()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] == "O" and (nr, nc) not in safe:
                safe.add((nr, nc))
                stack.append((nr, nc))
    for r in range(rows):
        for c in range(cols):
            if board[r][c] == "O" and (r, c) not in safe:
                board[r][c] = "X"
    return board
`;

export const template = {
  category: 'Graph',
  pattern: 'Border-first flood fill',
  templateName: 'border-flood-fill',
  title: 'Surrounded regions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Seed set', text: 'Change which cells start the flood (edges, one side only, or specific targets); the spread rule stays the same.' },
    { name: 'Marking rule', text: 'Store the reached cells in a separate set, or overwrite them with a marker, depending on whether the original grid must survive.' },
    { name: 'Output', text: 'Return the flipped grid, a count of captured cells, or the list of enclosed positions; the flood fill does not change.' },
  ],
  patterns: [
    { name: 'Outside in', text: 'Anything connected to the boundary is safe, so starting the search from the edges removes every cell that could escape.' },
    { name: 'Explicit stack', text: 'An iterative stack replaces recursion, so large grids do not exceed the call depth limit.' },
    { name: 'Two-phase decision', text: 'Collect what is reached first, then make one pass to decide each remaining cell, which keeps the rule for each cell simple.' },
  ],
};
