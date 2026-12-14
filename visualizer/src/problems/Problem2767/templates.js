// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Dynamic programming over end positions",
  templateName: "partition-string-into-minimum-beautiful-substrings",
  title: "Partition String Into Minimum Beautiful Substrings",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Dynamic programming over end positions", text: "Let dp[i] be the fewest pieces for the prefix ending at i, and try every valid start for the last piece." },
  ],
};
