// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template splits the numbers into two halves, lists the sums of each half, and matches the halves by sorting and searching.
import { python } from './algorithm';

const SIMILAR = [
  { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'a subset sum question on a set of values' },
  { number: 494, title: 'Target Sum', relation: 'similar_to', pattern: 'counts the sign choices that reach a target sum' },
  { number: 2035, title: 'Partition Array Into Two Arrays to Minimize Sum Difference', relation: 'variation_of', pattern: 'meet in the middle on two halves to match sums' },
];

export const template = {
  category: 'Meet in the middle',
  pattern: 'Split, list sums, match',
  templateName: 'meet-in-middle-sums',
  title: 'Closest subsequence sum',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Exact target', text: 'Look for an exact match instead of the closest sum.' },
    { name: 'Counting', text: 'Count the pairs of sums instead of finding the closest.' },
    { name: 'Halves', text: 'Change how the two halves are built.' },
  ],
  patterns: [
    { name: 'Two half lists', text: 'Each half has at most about 2 to the power of half the length sums.' },
    { name: 'Sort and search', text: 'Sorting one list lets each sum of the other find its closest partner.' },
    { name: 'Closest wins', text: 'The answer is the closest pair found across the halves.' },
  ],
};
