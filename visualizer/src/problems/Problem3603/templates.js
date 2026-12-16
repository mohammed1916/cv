// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Row-order DP',
  templateName: 'problem3603-main',
  title: 'Minimum Cost Path with Alternating Directions II',
  similarProblems: [
    { number: 64, title: 'Minimum Path Sum', relation: 'similar_to', pattern: 'grid DP' },
    { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'right and down moves' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different cost', text: 'Change the entering cost; the DP stays.' },
    { name: 'Wait cost', text: 'Add the wait cost whenever a cell is left.' },
    { name: 'Move set', text: 'Add a diagonal move for more options.' },
  ],
  patterns: [
    { name: 'Row-order DP', text: 'Process cells in row order, keeping the cheaper of the two incoming moves plus the cell' },
  ],
};
