import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Hash Table",
  pattern: "Hash Table approach",
  templateName: "smallest-palindromic-rearrangement-i",
  title: "Smallest Palindromic Rearrangement I",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Smallest Palindromic Rearrangement I", text: "Place the smallest available letters in the left half in alphabetical order, put any odd-count letter in the middle, and mirror the left half." }],
};
