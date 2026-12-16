// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the backtracking path: try each knight move from the current square, undo on a dead end, and order the options by fewest onward moves.

const SIMILAR = [
  { number: 51, title: 'N-Queens', relation: 'similar_to', pattern: 'place pieces one at a time, undoing the choice when a branch fails' },
  { number: 37, title: 'Sudoku Solver', relation: 'similar_to', pattern: 'fill one cell at a time, undo on a dead end, try the most constrained choice first' },
  { number: 79, title: 'Word Search', relation: 'similar_to', pattern: 'walk a grid path, mark a cell as used, unmark it when the branch fails' },
];

const CODE = `MOVES = [(1, 2), (2, 1), (2, -1), (1, -2), (-1, -2), (-2, -1), (-2, 1), (-1, 2)]

def knights_tour(rows, cols, start):
    board = [[-1] * cols for _ in range(rows)]
    def free(r, c):
        return 0 <= r < rows and 0 <= c < cols and board[r][c] == -1
    def onward(r, c):
        return sum(1 for dr, dc in MOVES if free(r + dr, c + dc))
    def walk(r, c, step):
        board[r][c] = step
        if step == rows * cols - 1:
            return True
        options = sorted((r + dr, c + dc) for dr, dc in MOVES if free(r + dr, c + dc))
        options.sort(key=lambda p: onward(*p))
        for nr, nc in options:
            if walk(nr, nc, step + 1):
                return True
        board[r][c] = -1              # undo before returning to the caller
        return False
    return board if walk(start[0], start[1], 0) else None
`;

export const template = {
  category: 'Backtracking',
  pattern: 'Path search with undo and ordering',
  templateName: 'backtrack-with-ordering',
  title: 'Knight path that visits every square once',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Move set', text: 'Change the move list for a different piece.' },
    { name: 'Return value', text: 'Return the route rather than the board when the route is what matters.' },
    { name: 'Larger boards', text: 'Limit the search with pruning, because the full search grows quickly.' },
  ],
  patterns: [
    { name: 'Choose, recurse, undo', text: 'Every choice is reversed when its branch fails.' },
    { name: 'Most constrained first', text: 'Squares with few onward moves are tried first, to fail early.' },
    { name: 'Stop at the full count', text: 'The walk ends when every square has been visited once.' },
  ],
};
