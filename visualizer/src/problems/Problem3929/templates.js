// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Table of best costs over prefixes",
  templateName: "minimum-partition-score-ii",
  title: "Minimum Partition Score II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Table of best costs over prefixes", text: "Fill a DP table over prefix end and part count, using prefix sums for each candidate part." },
  ],
};
