import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Hash Table",
  pattern: "Hash Table approach",
  templateName: "number-of-prefix-connected-groups",
  title: "Number of Prefix Connected Groups",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Number of Prefix Connected Groups", text: "Words that share their first k letters form one group, so bucket the words by that prefix and count the buckets with at least two words." }],
};
