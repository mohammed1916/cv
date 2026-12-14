import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "change-minimum-characters-to-satisfy-one-of-three-conditions",
  title: "Change Minimum Characters to Satisfy One of Three Conditions",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Change Minimum Characters to Satisfy One of Three Conditions", text: "Try every boundary letter and count the characters on the wrong side, using letter frequency prefix sums." }],
};
