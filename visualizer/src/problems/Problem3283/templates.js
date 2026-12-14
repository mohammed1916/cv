// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Bitmask minimax over captured pawns',
  templateName: 'problem3283-main',
  title: 'Maximum Number of Moves to Kill All Pawns',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Precompute knight distances, then choose the next pawn for each set of captured pawns with a memoised search over bitmasks.' },
  ],
  patterns: [
    { name: 'Bitmask minimax over captured pawns', text: 'Precompute knight distances, then choose the next pawn for each set of captured pawns with a memoised search over bitmasks.' },
  ],
};
