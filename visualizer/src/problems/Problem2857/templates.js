import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "General",
  pattern: "General approach",
  templateName: "count-pairs-of-points-with-distance-k",
  title: "Count Pairs of Points With Distance k",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Count Pairs of Points With Distance k", text: "XOR is its own inverse, so each earlier point can be found by a hash lookup for every split of k between the two coordinates." }],
};
