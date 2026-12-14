import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "minimum-cost-to-move-between-indices",
  title: "Minimum Cost to Move Between Indices",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Minimum Cost to Move Between Indices", text: "Each index has one nearest neighbour by value. A cheapest-route search mixes direct value-gap jumps with one-cost neighbour hops." }],
};
