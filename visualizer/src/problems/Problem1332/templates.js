// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "String",
  pattern: "Observation on two letters",
  templateName: "problem1332-observation-on-two-letters",
  title: "Remove Palindromic Subsequences",
  similarProblems: [
    { number: 647, title: "Palindromic Substrings", relation: 'similar_to', pattern: "palindromes in strings" },
    { number: 516, title: "Longest Palindromic Subsequence", relation: 'similar_to', pattern: "palindrome subsequence" },
    { number: 125, title: "Valid Palindrome", relation: 'similar_to', pattern: "palindrome test" },
  ],
  code: python,
  commonChanges: [
    { name: "Count", text: "The answer is 0 for empty, 1 for a palindrome, else 2." },
    { name: "Reason", text: "All a letters form one palindromic subsequence, and all b letters form another." },
  ],
  patterns: [
    { name: "At most two", text: "Two letters give at most two deletions." },
    { name: "Palindrome test", text: "Only a palindrome check separates 1 from 2." },
  ],
};
