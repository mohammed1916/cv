// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Prefix Sums',
  pattern: 'Prefix sums at each cut',
  templateName: "split-array-with-minimum-difference",
  title: "Split Array With Minimum Difference",
  similarProblems: [
    { number: 724, title: 'Find Pivot Index', relation: 'similar_to', pattern: 'compare the left sum with the right sum at each position' },
    { number: 1991, title: 'Find the Middle Index in Array', relation: 'similar_to', pattern: 'prefix sums against a total' },
    { number: 915, title: 'Partition Array into Disjoint Intervals', relation: 'similar_to', pattern: 'validate each split point' },
  ],
  code: python,
  commonChanges: [
    { name: 'Looser order', text: 'Allow equal neighbours by changing the strict comparison to non-strict in the validity check.' },
    { name: 'Precompute validity', text: 'Mark rising prefixes and falling suffixes once so each cut is checked in constant time.' },
  ],
  patterns: [
    { name: 'One cut at a time', text: 'Check the left part rises and the right part falls, then compare sums.' },
    { name: 'Edge case', text: 'If no cut is valid, report that rather than a gap of zero.' },
  ],
};
