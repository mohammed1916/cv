// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

const SIMILAR = [
  { number: 462, title: 'Minimum Moves to Equal Array Elements II', relation: 'similar_to', pattern: 'median minimises total distance' },
  { number: 189, title: 'Rotate Array', relation: 'general_pattern', pattern: 'gcd splits a circular array into cycles' },
];

export const template = {
  category: "Array",
  pattern: "Group by cycle and median",
  templateName: "make-k-subarray-sums-equal",
  title: "Make K-Subarray Sums Equal",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other cost', text: 'If the cost per change differs, replace the median with a weighted median.' },
    { name: 'Window size', text: 'A different window size k changes the number of cycles through gcd(n, k).' },
  ],
  patterns: [
    { name: 'Gcd cycles', text: 'Indices that must share a value form gcd(n, k) cycles.' },
    { name: 'Median per cycle', text: 'Moving each cycle to its median minimises total change.' },
  ],
};
