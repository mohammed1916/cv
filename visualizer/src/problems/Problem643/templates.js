// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Fixed window running sum.
import { python } from './algorithm';

const SIMILAR = [
  { number: 209, title: 'Minimum Size Subarray Sum', relation: 'similar_to', pattern: 'moves a window along an array' },
  { number: 239, title: 'Sliding Window Maximum', relation: 'similar_to', pattern: 'keeps a fixed size window across the array' },
  { number: 1343, title: 'Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold', relation: 'similar_to', pattern: 'checks the average of each fixed window' },
];

export const template = {
  category: 'Sliding window',
  pattern: 'Fixed window running sum',
  templateName: 'fixed-window-running-sum',
  title: 'Maximum Average Subarray I',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other statistic', text: 'Track the maximum or minimum of the window instead of the sum.' },
    { name: 'Prefix sums', text: 'Subtract two prefix sums to get each window sum.' },
  ],
  patterns: [
    { name: 'Add one, drop one', text: 'Each step updates the sum with two operations.' },
    { name: 'Compare sums', text: 'Compare sums, then divide once at the end.' },
  ],
};
