// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: First and last occurrence.
import { python } from './algorithm';

const SIMILAR = [
  { number: 5, title: "Longest Palindromic Substring", relation: 'similar_to', pattern: "palindrome centers" },
  { number: 647, title: "Palindromic Substrings", relation: 'similar_to', pattern: "counting palindromes" },
];

export const template = {
  category: "String",
  pattern: "First and last occurrence",
  templateName: 'problem1930-main',
  title: "Unique Length-3 Palindromic Subsequences",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Length", text: "Longer palindromes." },
    { name: "Set", text: "Distinct middles." },
  ],
  patterns: [
    { name: "Outer pair", text: "First and last." },
    { name: "Middle set", text: "Distinct between." },
  ],
};
