// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'Sliding Window',
  pattern: 'Window over sorted positions',
  templateName: 'window-median-cost',
  title: 'Minimum moves to pick K ones',
  similarProblems: [
    { number: 1703, title: 'Minimum Adjacent Swaps for K Consecutive Ones', relation: 'similar_to', pattern: 'gather k ones around a median' },
    { number: 462, title: 'Minimum Moves to Equal Array Elements II', relation: 'similar_to', pattern: 'distance to a median is the cost' },
  ],
  code: python,
  commonChanges: [
    { name: 'Change budget', text: 'If maxChanges is zero, only swaps are allowed and the window decides everything.' },
    { name: 'Free change', text: 'If changes cost nothing, the window and the median fixing still apply.' },
  ],
  patterns: [
    { name: 'Ones as positions', text: 'List the indexes of the ones and slide a window.' },
    { name: 'Median cost', text: 'The swap cost around the median is the sum of distances.' },
  ],
};
