// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is constraint backtracking: choose a value for the next open slot, check the constraints, recurse, and undo the choice when no completion follows.

const SIMILAR = [
  { number: 51, title: 'N-Queens', relation: 'similar_to', pattern: 'place one piece per row, check the shared lines, and undo the placement when a row has no safe square' },
  { number: 36, title: 'Valid Sudoku', relation: 'variation_of', pattern: 'the same row, column and box rules, but the board is only checked, never filled in' },
  { number: 22, title: 'Generate Parentheses', relation: 'similar_to', pattern: 'build a sequence one symbol at a time, prune the branches that break a rule, and backtrack' },
];

const CODE = `def solve(board):
    def fits(r, c, d):
        for i in range(9):
            if board[r][i] == d or board[i][c] == d:
                return False
        top, left = 3 * (r // 3), 3 * (c // 3)
        for i in range(top, top + 3):
            for j in range(left, left + 3):
                if board[i][j] == d:
                    return False
        return True

    def search(pos):
        if pos == 81:
            return True
        r, c = divmod(pos, 9)
        if board[r][c] != ".":
            return search(pos + 1)
        for d in "123456789":
            if fits(r, c, d):
                board[r][c] = d
                if search(pos + 1):
                    return True
                board[r][c] = "."
        return False

    search(0)
    return board
`;

export const template = {
  category: 'Backtracking',
  pattern: 'Choose, check, recurse, undo',
  templateName: 'constraint-backtracking',
  title: 'Sudoku solver',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Slot order', text: 'Visit the open slots in a different order, such as the cell with the fewest candidates, and the same undo step still applies.' },
    { name: 'Candidate set', text: 'Change the values tried at each slot (letters, rows, pieces) and the fit check changes with them, while the search shape stays the same.' },
    { name: 'Stop rule', text: 'Return the first full solution, or collect every solution by continuing after each success and counting them.' },
  ],
  patterns: [
    { name: 'Undo on failure', text: 'A choice is written before the recursive call and cleared after it fails, so every branch starts from the same board.' },
    { name: 'Check before descending', text: 'A value is only written when it satisfies every rule, so the recursion never explores a board that is already broken.' },
    { name: 'Fixed visiting order', text: 'Stepping through the slots in one fixed order means each position is decided exactly once along any path.' },
  ],
};
