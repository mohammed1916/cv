import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Dynamic Programming",
  pattern: "Dynamic Programming approach",
  templateName: "partition-string",
  title: "Partition String",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Partition String", text: "Cut a string from left to right: keep growing the current piece until it differs from every piece already kept, then keep it and start the next piece. Return the kept pieces in order." }],
};
