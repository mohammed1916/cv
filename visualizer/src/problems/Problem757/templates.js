import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "General",
  pattern: "General approach",
  templateName: "set-intersection-size-at-least-two",
  title: "Set Intersection Size At Least Two",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Set Intersection Size At Least Two", text: "Sort by right end and greedily keep the two latest chosen points, adding the rightmost points needed." }],
};
