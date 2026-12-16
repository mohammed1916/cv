// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Running minimum',
  templateName: 'approach-running-minimum',
  title: 'Minimum Cost to Reach Every Position',
  similarProblems: [
    { number: 121, title: 'Best Time to Buy and Sell Stock', relation: 'similar_to', pattern: 'running minimum' },
    { number: 238, title: 'Product of Array Except Self', relation: 'similar_to', pattern: 'one prefix pass over the array' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Running maximum', text: 'Track the maximum instead of the minimum for the opposite goal.' },
    { name: 'Index of best', text: 'Store the index of the minimum for tie rules.' },
    { name: 'Both directions', text: 'Add a suffix pass if cost can be paid from either end.' },
  ],
  patterns: [],
};
