import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Hash Table",
  pattern: "Hash Table approach",
  templateName: "minimum-number-of-operations-to-make-word-k-periodic",
  title: "Minimum Number of Operations to Make Word K-Periodic",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Minimum Number of Operations to Make Word K-Periodic", text: "Split the word into length-k blocks and keep the most frequent block fixed." }],
};
