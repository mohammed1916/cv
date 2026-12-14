import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "String",
  pattern: "String approach",
  templateName: "move-pieces-to-obtain-a-string",
  title: "Move Pieces to Obtain a String",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Move Pieces to Obtain a String", text: "Match the pieces of both strings in order with two pointers; an L may only move left and an R may only move right." }],
};
