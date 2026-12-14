// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps a count for each row, column and diagonal, and checks only the lines through the last move.
import { python } from './algorithm';

const SIMILAR = [
  { number: 348, title: 'Design Tic-Tac-Toe', relation: 'similar_to', pattern: 'keeps counts per row, column and diagonal so each move is checked in constant time' },
  { number: 36, title: 'Valid Sudoku', relation: 'similar_to', pattern: 'tracks what is already used in each line' },
  { number: 2319, title: 'Check if Matrix Is X-Matrix', relation: 'similar_to', pattern: 'checks the diagonals of a square grid' },
];

export const template = {
  category: 'Simulation',
  pattern: 'Check lines through the last move',
  templateName: 'line-counts-last-move',
  title: 'Find winner on tic-tac-toe',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Larger board', text: 'Keep the same line counts for a bigger board; only the size changes.' },
    { name: 'Count moves', text: 'Stop as soon as a line is full, returning the winner before the end.' },
    { name: 'Full scan', text: 'Check every line after each move instead, at higher cost.' },
  ],
  patterns: [
    { name: 'Only the last move can win', text: 'A new win must pass through the cell just played, so only its lines need checking.' },
    { name: 'Turn decides the mark', text: 'Moves alternate between the two players, so the mark follows from the move number.' },
    { name: 'Draw or pending', text: 'A full board with no line is a draw; otherwise the game is still pending.' },
  ],
};
