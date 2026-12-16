// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Sum each window",
  templateName: "sum-of-variable-length-subarrays",
  title: "Sum of Variable Length Subarrays",
  similarProblems: [
    { number: 303, title: 'Range Sum Query - Immutable', relation: 'similar_to', pattern: 'prefix sums answer any range' },
    { number: 1480, title: 'Running Sum of 1d Array', relation: 'similar_to', pattern: 'build the prefix array once' },
  ],
  code: python,
  commonChanges: [
    { name: 'Variable start rule', text: 'Change how the start index is computed; the prefix-sum lookup stays.' },
    { name: 'Clamp the start', text: 'Clamp the start at 0 when it would fall before the array.' },
    { name: 'Many queries', text: 'For many different queries, build the prefix array once and answer each in O(1).' },
  ],
  patterns: [
    { name: "Sum each window", text: "Add the values in every window directly." },
  ],
};
