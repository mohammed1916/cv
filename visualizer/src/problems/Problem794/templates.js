// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a board check: count the marks, then test each line of the board for a winner.
import { python } from './algorithm';

const SIMILAR = [
  { number: 348, title: 'Design Tic-Tac-Toe', relation: 'similar_to', pattern: 'row, column and diagonal counters update in O(1) per move, so a win is detected the moment it happens' },
  { number: 1275, title: 'Find Winner on a Tic Tac Toe Game', relation: 'variation_of', pattern: 'the same line test, applied to a list of moves rather than a finished board' },
  { number: 36, title: 'Valid Sudoku', relation: 'similar_to', pattern: 'scan fixed groups of cells (rows, columns, boxes) and reject a group that breaks its rule' },
];

export const template = {
  category: 'Simulation',
  pattern: 'Count, then check fixed lines',
  templateName: 'count-then-check-lines',
  title: 'Validate a board state',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Bigger board', text: 'Check the same rows, columns and diagonals of an n by n board; the count rule becomes a per-player move budget.' },
    { name: 'Win length', text: 'Require k in a row instead of three; the line list is built from k, the test does not change.' },
    { name: 'Return value', text: 'Return the winner, a move count, or the first move that broke the rules; the scan stays the same.' },
  ],
  patterns: [
    { name: 'Count before checking', text: 'Turn order is a property of the counts, so the count test runs before any line test.' },
    { name: 'Winning lines are fixed', text: 'Each line is a fixed list of cells, so one loop tests every line the same way.' },
    { name: 'A win ends the game', text: 'If both players appear to win, the state is impossible, because the game would have stopped at the first win.' },
  ],
};
