// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template splits the numbers into two halves, lists the sums of each half by size, and matches the halves with sorted search.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1755, title: 'Closest Subsequence Sum', relation: 'similar_to', pattern: 'meet in the middle over two halves of sums' },
  { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'a split of values into two groups' },
  { number: 698, title: 'Partition to K Equal Sum Subsets', relation: 'similar_to', pattern: 'divides values into groups with a fixed sum' },
];

export const template = {
  category: 'Meet in the middle',
  pattern: 'Sorted halves and binary search',
  templateName: 'sorted-halves-search',
  title: 'Minimum sum difference of two halves',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Three parts', text: 'Split into more than two groups with a larger table.' },
    { name: 'Equal count', text: 'Keep the same halves and count the matches.' },
    { name: 'Exact target', text: 'Look for an exact sum.' },
  ],
  patterns: [
    { name: 'Halves by subset size', text: 'Sums are grouped by how many values they use.' },
    { name: 'Sorted search', text: 'A sorted list lets each sum find its closest partner.' },
    { name: 'Closest difference', text: 'The answer is the smallest difference found.' },
  ],
};
