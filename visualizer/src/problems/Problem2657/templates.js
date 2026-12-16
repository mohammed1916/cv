import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
const SIMILAR = [
  { number: 349, title: 'Intersection of Two Arrays', relation: 'general_pattern', pattern: 'values seen on both sides' },
  { number: 2215, title: 'Find the Difference of Two Arrays', relation: 'general_pattern', pattern: 'compare two arrays through sets' },
];

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "find-the-prefix-common-array-of-two-arrays",
  title: "Find the Prefix Common Array of Two Arrays",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Not permutations', text: 'If values may repeat, track counts with a map rather than sets.' },
    { name: 'Single set', text: 'One set with a count per value works too.' },
  ],
  patterns: [
    { name: 'Two sets', text: 'Track the values seen in each array.' },
    { name: 'Running count', text: 'A new value adds one when the other side has already seen it.' },
  ],
};
