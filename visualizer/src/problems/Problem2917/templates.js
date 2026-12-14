import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "find-the-k-or-of-an-array",
  title: "Find the K-or of an Array",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Find the K-or of an Array", text: "Count how many numbers have each bit set and keep the bits that at least k numbers share." }],
};
