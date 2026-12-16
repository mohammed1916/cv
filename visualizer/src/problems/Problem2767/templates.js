// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Dynamic programming over end positions",
  templateName: "partition-string-into-minimum-beautiful-substrings",
  title: "Partition String Into Minimum Beautiful Substrings",
  similarProblems: [
    { number: 132, title: 'Palindrome Partitioning II', relation: 'similar_to', pattern: 'fewest pieces so that every piece passes a test' },
    { number: 139, title: 'Word Break', relation: 'similar_to', pattern: 'prefix DP over valid last pieces' },
  ],
  code: python,
  commonChanges: [
    { name: 'Other power base', text: 'Precompute the binary forms of another base power and use that set as the allowed pieces.' },
    { name: 'Return the pieces', text: 'Store the chosen start for each end to rebuild the partition.' },
  ],
  patterns: [
    { name: "Dynamic programming over end positions", text: "Let dp[i] be the fewest pieces for the prefix ending at i, and try every valid start for the last piece." },
  ],
};
