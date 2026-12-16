import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: "Array",
  pattern: "Median and nearest palindromes",
  templateName: "minimum-cost-to-make-array-equalindromic",
  title: "Minimum Cost to Make Array Equalindromic",
  similarProblems: [
    { number: 462, title: "Minimum Moves to Equal Array Elements II", relation: "similar_to", pattern: "median minimises total distance" },
    { number: 564, title: "Find the Closest Palindrome", relation: "similar_to", pattern: "nearest palindromic number" },
  ],
  code: python,
  commonChanges: [
    { name: "Any target", text: "If the target need not be a palindrome, the median is the best." },
    { name: "Cost power", text: "With squared cost the best target moves toward the mean." },
  ],
  patterns: [
    { name: "Median and nearest palindromes", text: "Only the palindromes closest to the median can be optimal, so test those candidates and keep the cheapest total." },
    { name: "Median", text: "The best target sits near the median, so build candidate palindromes around it." },
    { name: "Try both sides", text: "Try the nearest palindrome below and above the median and take the cheaper." },
  ],
};
