import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "campus-bikes",
  title: "Campus Bikes",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Campus Bikes", text: "Give each worker the closest free bike by Manhattan distance, taking pairs from shortest to longest with index tie-breaks." }],
};
