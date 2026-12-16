// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

const SIMILAR = [
  { number: 132, title: 'Palindrome Partitioning II', relation: 'similar_to', pattern: 'dynamic programming over cut points' },
  { number: 410, title: 'Split Array Largest Sum', relation: 'similar_to', pattern: 'optimal split of an array into pieces' },
  { number: 813, title: 'Largest Sum of Averages', relation: 'similar_to', pattern: 'best split into k parts with a table over prefixes' },
];

export const template = {
  category: "Array",
  pattern: "Dynamic programming over prefixes",
  templateName: "minimum-cost-to-split-an-array",
  title: "Minimum Cost to Split an Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different cost', text: 'Replace k plus the trimmed length by another piece cost and the table still works.' },
    { name: 'Fewer scans', text: 'Keep a running count of duplicates for each end as the start moves back.' },
  ],
  patterns: [
    { name: 'Best split table', text: 'Let each prefix hold the cheapest cost to split it.' },
    { name: 'Trim cost', text: 'A piece costs k plus the number of values that repeat inside it.' },
  ],
};
