// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: interval table.
import { python } from './algorithm'

const SIMILAR = [
  { number: 516, title: "Longest Palindromic Subsequence", relation: 'similar_to', pattern: "same interval table idea" },
  { number: 647, title: "Palindromic Substrings", relation: 'similar_to', pattern: "same interval table idea" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Interval table",
  templateName: "interval-dp-palindromes",
  title: "Count Different Palindromic Subsequences",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Alphabet", text: "Run the inner case for each letter that could sit at both ends." },
    { name: "Modulus", text: "Reduce after each addition and subtraction." },
  ],
  patterns: [
    { name: "Interval DP", text: "Solve ranges by increasing length." },
    { name: "Nearest equal letters", text: "Find the first and last copy of the end letter inside the range." },
  ],
};
