// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Greedy column by column',
  templateName: 'approach-greedy-column-by-column',
  title: 'Minimum Operations to Make Columns Strictly Increasing',
  similarProblems: [
    { number: 1827, title: 'Minimum Operations to Make the Array Increasing', relation: 'similar_to', pattern: 'raise each value to one more than the previous' },
    { number: 665, title: 'Non-decreasing Array', relation: 'similar_to', pattern: 'fix the order with a running neighbour check' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Non-decreasing', text: 'If equal neighbours are allowed, raise a cell only when it is smaller than the cell above.' },
    { name: 'Rows instead', text: 'To work along rows, transpose the grid and run the same scan.' },
    { name: 'Lowering', text: 'If operations could lower values, the answer would no longer be forced.' },
  ],
  patterns: [],
};
