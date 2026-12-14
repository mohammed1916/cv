// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the items so that a chain can only grow in one direction, then finds the longest increasing chain with tails and binary search.
import { python } from './algorithm';

const SIMILAR = [
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'variation_of', pattern: 'the same tails array, searched with binary search for each new value' },
  { number: 646, title: 'Maximum Length of Pair Chain', relation: 'similar_to', pattern: 'sorts pairs, then builds the longest chain over the sorted order' },
  { number: 1691, title: 'Maximum Height by Stacking Cuboids', relation: 'similar_to', pattern: 'sorts boxes so each one can only sit on a larger one, then runs the chain search' },
];

export const template = {
  category: 'Dynamic programming on sequences',
  pattern: 'Sort, then LIS on tails',
  templateName: 'sort-then-lis-tails',
  title: 'Russian doll envelopes',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Three dimensions', text: 'Sort by one dimension, then use the chain search over the others; more dimensions need a different structure.' },
    { name: 'Non-strict fit', text: 'Allow equal values by changing the binary search to lower bound on the tails.' },
    { name: 'Longest decreasing', text: 'Negate the second key or reverse the order, so the chain search finds decreasing runs.' },
  ],
  patterns: [
    { name: 'Tie-break by sorting', text: 'Sorting equal widths by descending height stops two envelopes with the same width from chaining.' },
    { name: 'Tails array', text: 'The tails array keeps the smallest end of each chain length, so the length of the array is the answer.' },
    { name: 'Binary search per item', text: 'Each item is placed with one binary search, so the search is O(n log n).' },
  ],
};
