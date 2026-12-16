// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find the longest odd palindrome ending and starting at each position.
import { python } from './algorithm';

const SIMILAR = [
  { number: 5, title: "Longest Palindromic Substring", relation: 'similar_to', pattern: "palindromes by expanding centres" },
  { number: 647, title: "Palindromic Substrings", relation: 'similar_to', pattern: "counts palindromes by centre" },
];

export const template = {
  category: "Palindromes",
  pattern: "Manacher then prefix best",
  templateName: "palindrome-center-prefix",
  title: "Two non-overlapping odd palindromes",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Any length", text: "Include even palindromes by handling gap centres too." },
    { name: "Sum instead of product", text: "Use the same prefix and suffix bests with a different combine." },
  ],
  patterns: [
    { name: "Expand from centres", text: "Each centre gives its longest palindrome." },
    { name: "Prefix and suffix best", text: "Combine the best on the left with the best on the right." },
  ],
};
