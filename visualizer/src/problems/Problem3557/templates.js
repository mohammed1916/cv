import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Tree",
  pattern: "Tree approach",
  templateName: "find-maximum-number-of-non-intersecting-substrings",
  title: "Find Maximum Number of Non Intersecting Substrings",
  similarProblems: [
    { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'choose the most non-overlapping pieces' },
    { number: 646, title: 'Maximum Length of Pair Chain', relation: 'similar_to', pattern: 'greedy by right end' },
  ],
  code: python,
  commonChanges: [
    { name: 'Length limit', text: 'Change the minimum length; the DP stays.' },
    { name: 'Other match rule', text: 'Change which end letters must match.' },
    { name: 'Greedy', text: 'Greedy on the earliest end replaces the DP for unweighted counts.' },
  ],
  patterns: [{ name: "Find Maximum Number of Non Intersecting Substrings", text: "A prefix DP picks the best number of non-overlapping substrings that are at least four letters long and share their first and last letter." }],
};
