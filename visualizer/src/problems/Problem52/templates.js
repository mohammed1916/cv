// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is backtracking with set lookups: place one queen per row, block its column and diagonals, and undo the placement on a dead end.
import { python } from './algorithm';

const SIMILAR = [
  { number: 51, title: 'N-Queens', relation: 'variation_of', pattern: 'the same placement search, but it records each board instead of counting it' },
  { number: 37, title: 'Sudoku Solver', relation: 'similar_to', pattern: 'place a candidate, recurse, and undo it when a later cell has no legal value' },
  { number: 22, title: 'Generate Parentheses', relation: 'similar_to', pattern: 'a recursive choice per position with a rule that prunes illegal branches' },
];

export const template = {
  category: 'Backtracking',
  pattern: 'Row-by-row placement with attack sets',
  templateName: 'backtrack-row-sets',
  title: 'Count N-Queens placements',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Collect boards', text: 'Append a copy of the board at each full placement instead of incrementing the count.' },
    { name: 'Bitmask sets', text: 'Store columns and diagonals as bits so each lookup is a single operation.' },
    { name: 'Pruning order', text: 'Check the most constrained rows first to reach dead ends sooner.' },
  ],
  patterns: [
    { name: 'One queen per row', text: 'Each row gets exactly one queen, so the search only chooses a column for the current row.' },
    { name: 'Diagonal identity', text: 'Squares on one diagonal share row minus column, and squares on the other share row plus column.' },
    { name: 'Undo on return', text: 'Remove the queen and its set entries before trying the next column, so each branch starts from the same state.' },
  ],
};
