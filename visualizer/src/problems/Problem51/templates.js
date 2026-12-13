// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is row-by-row backtracking: place one piece per row, keep sets of blocked lines, and undo each choice on the way back.

const SIMILAR = [
  { number: 52, title: 'N-Queens II', relation: 'variation_of', pattern: 'the same placement search, but only the number of valid boards is returned' },
  { number: 37, title: 'Sudoku Solver', relation: 'similar_to', pattern: 'try each candidate for an empty cell, recurse, and undo the choice when it fails' },
  { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'build a candidate one position at a time, mark what is used, and remove the mark on backtrack' },
];

const CODE = `def solve_n_queens(n):
    used_cols = set()
    used_diag = set()
    used_anti = set()
    board = [['.'] * n for _ in range(n)]
    boards = []

    def place(row):
        if row == n:
            boards.append([''.join(line) for line in board])
            return
        for col in range(n):
            if col in used_cols or (row - col) in used_diag or (row + col) in used_anti:
                continue
            board[row][col] = 'Q'
            used_cols.add(col)
            used_diag.add(row - col)
            used_anti.add(row + col)
            place(row + 1)
            board[row][col] = '.'
            used_cols.discard(col)
            used_diag.discard(row - col)
            used_anti.discard(row + col)

    place(0)
    return boards
`;

export const template = {
  category: 'Backtracking',
  pattern: 'Row-by-row backtracking with conflict sets',
  templateName: 'row-backtrack-conflict-sets',
  title: 'N-Queens',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count instead of collect', text: 'Replace the list of boards with a counter; the search and the undo steps stay identical.' },
    { name: 'Extra blocked lines', text: 'Add a new conflict rule, such as a blocked square or a knight move, as one more set checked before placing a piece.' },
    { name: 'Board shape', text: 'For a rectangular board or a different piece, change the bounds of the row and column loops and the set keys that describe a conflict.' },
  ],
  patterns: [
    { name: 'One choice per level', text: 'Each row receives exactly one queen, so the search tree depth equals the number of rows and no row is revisited.' },
    { name: 'Sets give constant-time conflict checks', text: 'Columns and both diagonals are stored as sets, so a square is tested without scanning the board.' },
    { name: 'Undo before the next choice', text: 'Every placement is removed after its recursive call, so each sibling branch starts from the same state.' },
  ],
};
