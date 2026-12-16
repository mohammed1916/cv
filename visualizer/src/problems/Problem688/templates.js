// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Probability table per step.
import { python } from './algorithm';

const SIMILAR = [
  { number: 576, title: 'Out of Boundary Paths', relation: 'similar_to', pattern: 'counts moves that leave a grid' },
  { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'builds counts across grid cells' },
  { number: 64, title: 'Minimum Path Sum', relation: 'similar_to', pattern: 'fills a grid table step by step' },
];

export const template = {
  category: 'DP',
  pattern: 'Probability table per step',
  templateName: 'step-by-step-probability-grid',
  title: 'Knight Probability in Chessboard',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different moves', text: 'Change the move list to another piece.' },
    { name: 'Two tables', text: 'Keep only the current and the next table.' },
  ],
  patterns: [
    { name: 'Spread forward', text: 'Each cell sends p / 8 to each legal square.' },
    { name: 'Sum the board', text: 'The answer is the total on the board after k steps.' },
  ],
};
