// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: 'Prefix Sums',
  pattern: 'Prefix sums with a hash map',
  templateName: "stable-subarrays-with-equal-boundary-and-interior-sum",
  title: "Stable Subarrays With Equal Boundary and Interior Sum",
  similarProblems: [
    { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'count earlier prefixes that match a target' },
    { number: 525, title: 'Contiguous Array', relation: 'similar_to', pattern: 'hash map from a prefix value to positions' },
  ],
  code: python,
  commonChanges: [
    { name: 'Longest subarray', text: 'Keep only the first index per prefix to get the longest length instead of a count.' },
    { name: 'Different condition', text: 'Change the key stored in the map when the equality rule changes.' },
  ],
  patterns: [
    { name: 'Match on the key', text: 'Each right end looks up the left ends with the needed prefix.' },
    { name: 'Edge case', text: 'Boundary values count in the sum, so check the smallest lengths carefully.' },
  ],
};
