import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Tree",
  pattern: "Tree approach",
  templateName: "pseudo-palindromic-paths-in-a-binary-tree",
  title: "Pseudo-Palindromic Paths in a Binary Tree",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Pseudo-Palindromic Paths in a Binary Tree", text: "Track each digit’s parity as a bitmask down the tree; a path is pseudo-palindromic when at most one digit has odd count." }],
};
