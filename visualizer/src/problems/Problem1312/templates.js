// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Interval DP",
  templateName: "problem1312-main",
  title: "Minimum Insertion Steps to Make a String Palindrome",
  similarProblems: [
    {
      "number": 516,
      "title": "Longest Palindromic Subsequence",
      "relation": "similar_to",
      "pattern": "same table shape"
    },
    {
      "number": 5,
      "title": "Longest Palindromic Substring",
      "relation": "similar_to",
      "pattern": "palindrome table"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Via subsequence", text: "The answer is the length minus the longest palindromic subsequence." },
    { name: "Reconstruct", text: "Walk the table to print the new string." },
  ],
  patterns: [
    { name: "Range by length", text: "Shorter ranges first." },
    { name: "Equal ends", text: "Equal ends reuse the inside." },
  ],
};
