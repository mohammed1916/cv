// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the values in descending order, then scans until the rank no longer reaches the value.
import { python } from './algorithm';

const SIMILAR = [
  { number: 275, title: 'H-Index II', relation: 'variation_of', pattern: 'the same threshold test on an array that is already sorted' },
  { number: 561, title: 'Array Partition', relation: 'similar_to', pattern: 'sorts first, then takes values by position in the sorted order' },
  { number: 179, title: 'Largest Number', relation: 'similar_to', pattern: 'sorts with a comparison that orders items by their effect on the result' },
];

export const template = {
  category: 'Sorting',
  pattern: 'Sort descending, scan for the threshold',
  templateName: 'sort-desc-threshold-scan',
  title: 'H-Index',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Sorted input', text: 'If the citations are already sorted, skip the sort and use a binary search on the position instead.' },
    { name: 'Counting buckets', text: 'Count the papers at each capped citation value, then scan from the top, which avoids the sort.' },
    { name: 'Lower bound', text: 'Change the comparison to find the smallest h that meets a different requirement.' },
  ],
  patterns: [
    { name: 'Sorted order gives rank', text: 'After sorting descending, the position of a paper is its rank, so a value and its rank can be compared directly.' },
    { name: 'Last place that holds', text: 'The h-index is the last rank whose citations still reach that rank.' },
    { name: 'Single scan', text: 'Once sorted, one pass finds the answer.' },
  ],
};
