// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Count then fill",
  templateName: "transform-array-by-parity",
  title: "Transform Array by Parity",
  similarProblems: [
    { number: 905, title: 'Sort Array By Parity', relation: 'similar_to', pattern: 'group even and odd values' },
    { number: 283, title: 'Move Zeroes', relation: 'similar_to', pattern: 'stable partition by a test' },
  ],
  code: python,
  commonChanges: [
    { name: 'Stable split', text: 'Two pointers can replace a sort when only two groups exist.' },
    { name: 'Different label', text: 'Label values by another rule such as sign and keep the same sort.' },
    { name: 'Descending', text: 'Sort in descending order if ones should come first.' },
  ],
  patterns: [
    { name: "Count then fill", text: "Count zeros and ones, then write them back in order." },
  ],
};
