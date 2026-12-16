// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Interval DP",
  templateName: "problem1246-main",
  title: "Palindrome Removal",
  similarProblems: [
    {
      "number": 516,
      "title": "Longest Palindromic Subsequence",
      "relation": "similar_to",
      "pattern": "interval table over substrings"
    },
    {
      "number": 1312,
      "title": "Minimum Insertion Steps to Make a String Palindrome",
      "relation": "similar_to",
      "pattern": "interval table for palindromes"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Cost of a single removal", text: "Change the base case if single items cost differently." },
    { name: "Different goal", text: "Count ways instead of the minimum by summing in place of taking the minimum." },
  ],
  patterns: [
    { name: "Range by length", text: "Fill smaller ranges before larger ones." },
    { name: "Match the ends", text: "When both ends are equal, they can leave with the inside block." },
  ],
};
