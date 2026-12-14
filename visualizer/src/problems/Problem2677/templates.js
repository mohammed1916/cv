import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "chunk-array",
  title: "Chunk Array",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Chunk Array", text: "Cut an array into consecutive pieces of a given size; the last piece may be shorter." }],
};
