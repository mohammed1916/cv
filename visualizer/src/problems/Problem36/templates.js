// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the single-pass tracking method: keep a set of seen digits for each row, column and box,
// and check every filled cell against all three before recording it.

const SIMILAR = [
  { number: 37, title: 'Sudoku Solver', relation: 'variation_of', pattern: 'the same row, column and box sets, but the board is filled in by backtracking' },
  { number: 49, title: 'Group Anagrams', relation: 'similar_to', pattern: 'group items under a shared key so that related entries are found by a single lookup' },
  { number: 128, title: 'Longest Consecutive Sequence', relation: 'similar_to', pattern: 'a hash set gives constant-time membership checks that replace a sort' },
];

const CODE = `def is_valid_sudoku(board):
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    for r in range(9):
        for c in range(9):
            value = board[r][c]
            if value == ".":
                continue
            box = 3 * (r // 3) + c // 3
            if value in rows[r] or value in cols[c] or value in boxes[box]:
                return False
            rows[r].add(value)
            cols[c].add(value)
            boxes[box].add(value)
    return True
`;

export const template = {
  category: 'Hashing',
  pattern: 'Seen-set per unit in one scan',
  templateName: 'unit-seen-sets',
  title: 'Valid sudoku',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Unit shape', text: 'Change the groups being checked (rows, columns, boxes, diagonals) and the same seen-set test applies to each new group.' },
    { name: 'Empty marker', text: 'Change the symbol that means empty and skip it before any set lookup, so it never counts as a repeat.' },
    { name: 'Board size', text: 'Change the grid size and box dimensions; the box index formula is the only part that depends on the layout.' },
  ],
  patterns: [
    { name: 'Check before record', text: 'A value is tested against all three sets before it is added, so a repeat is caught at the moment its second copy is reached.' },
    { name: 'One set per unit', text: 'Each row, column and box keeps its own set, so a clash is judged only within the groups that actually share the cell.' },
    { name: 'Map cell to box', text: 'A single formula maps a cell to its box index, which lets one pass feed all three unit checks.' },
  ],
};
