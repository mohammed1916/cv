// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the queen-move case split: zero moves when equal, one move when on a shared line, otherwise two.

const SIMILAR = [
  { number: 51, title: 'N-Queens', relation: 'similar_to', pattern: 'queens attack along rows, columns and diagonals' },
  { number: 1197, title: 'Minimum Knight Moves', relation: 'similar_to', pattern: 'shortest moves between two squares' },
];

const CODE = `def queen_moves(source, target):
    if source == target:
        return 0
    (r1, c1), (r2, c2) = source, target
    if r1 == r2 or c1 == c2 or abs(r1 - r2) == abs(c1 - c2):
        return 1
    return 2
`;

export const template = {
  category: 'Math',
  pattern: 'Case split on lines',
  templateName: 'queen-case-split',
  title: 'Minimum queen moves to reach a target',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Piece', text: 'Change the line test to the moves of another piece.' },
    { name: 'Blockers', text: 'Add a check for blocked squares when the board has obstacles.' },
    { name: 'Board', text: 'Keep the same case split when the board is larger.' },
  ],
  patterns: [
    { name: 'Case split', text: 'A few cases cover every position.' },
    { name: 'Shared line', text: 'Same row, column or diagonal means one move.' },
    { name: 'Two moves', text: 'Any other target takes two moves through a corner square.' },
  ],
};
