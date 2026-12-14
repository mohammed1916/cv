// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is binary search on a sorted array where value minus index is non-decreasing: a value below its index means the answer is to the right.
import { python } from './algorithm';

const SIMILAR = [
  { number: 704, title: 'Binary Search', relation: 'similar_to', pattern: 'halve a sorted range until the target is found' },
  { number: 852, title: 'Peak Index in a Mountain Array', relation: 'similar_to', pattern: 'a comparison on neighbours decides which half to keep' },
  { number: 162, title: 'Find Peak Element', relation: 'similar_to', pattern: 'a comparison on neighbours narrows the range' },
];

export const template = {
  category: 'Binary Search',
  pattern: 'Binary search on value minus index',
  templateName: 'search-value-minus-index',
  title: 'Fixed point',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Distinct values', text: 'When values are distinct integers, the difference is strictly increasing, so the search can stop at the first match.' },
    { name: 'Smallest index', text: 'Keep searching left after each match to report the first fixed point.' },
    { name: 'Linear scan', text: 'A single pass finds the same answer when the array is not sorted.' },
  ],
  patterns: [
    { name: 'Difference sign', text: 'A value below its index sends the search right, and a value above sends it left.' },
    { name: 'Monotone difference', text: 'Sorted distinct integers make value minus index non-decreasing, so the halves can be discarded.' },
    { name: 'Report none', text: 'When the range empties with no match, the answer is -1.' },
  ],
};
