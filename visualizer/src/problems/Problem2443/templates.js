// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Try every candidate',
  templateName: 'problem2443-main',
  title: 'Sum of Number and Its Reverse',
  similarProblems: [
    { number: 633, title: "Sum of Square Numbers", relation: "similar_to", pattern: "try each candidate" },
    { number: 9, title: "Palindrome Number", relation: "similar_to", pattern: "reverse digits to compare" },
  ],
  code: python,
  commonChanges: [
    { name: "Range", text: "Only candidates up to num need checking." },
    { name: "Count ways", text: "Count all valid candidates, not just the first." },
  ],
  patterns: [
    { name: "Try each x", text: "For each x compute x plus reverse." },
    { name: "Compare to num", text: "Return true if any equals num." },
  ],
};
