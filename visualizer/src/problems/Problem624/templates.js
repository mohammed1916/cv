// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps the running minimum and maximum of the values seen so far, because the best pair across arrays always uses one of those extremes.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1855, title: 'Maximum Distance Between a Pair of Values', relation: 'similar_to', pattern: 'pair two sorted arrays and keep the widest index gap' },
  { number: 152, title: 'Maximum Product Subarray', relation: 'similar_to', pattern: 'track the running maximum and minimum while scanning' },
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'keep the best sum that ends at the current index' },
];

export const template = {
  category: 'Array',
  pattern: 'Running extremes',
  templateName: 'running-extremes',
  title: 'Maximum distance in arrays',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Within one array', text: 'Keep the running extremes as you scan a single array, comparing each value against the minimum seen before it.' },
    { name: 'Sorted inputs', text: 'When each array is sorted, the extremes are the first and last items, so the scan reduces to two comparisons.' },
    { name: 'Maximum difference', text: 'Track a running minimum and report the largest gap from it; the pattern is the same as the cross-array case.' },
  ],
  patterns: [
    { name: 'Extremes are enough', text: 'The best pair from different arrays uses the smallest value from one array and the largest from another.' },
    { name: 'Skip the same array', text: 'Pairs from the same array are not allowed, so the update compares against the other arrays only.' },
    { name: 'Update after comparing', text: 'Compare the current array against the extremes from earlier arrays, then fold its own extremes in.' },
  ],
};
