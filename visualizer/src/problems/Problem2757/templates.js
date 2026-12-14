import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "generate-circular-array-values",
  title: "Generate Circular Array Values",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Generate Circular Array Values", text: "Build a generator that first yields arr[startIndex], then accepts a signed jump on every later call, moves that far around the array treated as a ring, and yields the value it lands on." }],
};
