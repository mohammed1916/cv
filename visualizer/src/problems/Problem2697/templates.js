import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Two Pointers",
  pattern: "Two Pointers approach",
  templateName: "lexicographically-smallest-palindrome",
  title: "Lexicographically Smallest Palindrome",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Lexicographically Smallest Palindrome", text: "Compare each mirrored pair of letters and change both to the smaller one; that is the fewest changes and the smallest palindrome." }],
};
