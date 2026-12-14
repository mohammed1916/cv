import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "String",
  pattern: "String approach",
  templateName: "minimum-cost-to-convert-string-ii",
  title: "Minimum Cost to Convert String II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Minimum Cost to Convert String II", text: "Run Floyd-Warshall over every distinct rule string, then let a prefix DP choose where to cut source and target into convertible pieces." }],
};
