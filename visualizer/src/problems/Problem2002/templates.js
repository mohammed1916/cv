// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Try each way to assign letters to the two groups.
import { python } from './algorithm';

const SIMILAR = [
  { number: 516, title: "Longest Palindromic Subsequence", relation: 'similar_to', pattern: "palindromic subsequence length" },
  { number: 1143, title: "Longest Common Subsequence", relation: 'similar_to', pattern: "subsequence DP" },
];

export const template = {
  category: "Bitmask",
  pattern: "Mask enumeration",
  templateName: "disjoint-mask-pair",
  title: "Two palindromic subsequences",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Sum", text: "Maximise the sum instead." },
    { name: "More groups", text: "Use more disjoint masks." },
  ],
  patterns: [
    { name: "Palindrome mask", text: "Precompute masks that are palindromes." },
    { name: "Disjoint pairs", text: "Combine masks with no overlap." },
  ],
};
