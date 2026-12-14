import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "maximum-value-sum-by-placing-three-rooks-ii",
  title: "Maximum Value Sum by Placing Three Rooks II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Maximum Value Sum by Placing Three Rooks II", text: "Each row only needs its three largest cells as candidates, because two other rooks can block at most two columns." }],
};
