// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Math approach",
  templateName: "closest-fair-integer",
  title: "Closest Fair Integer",
  similarProblems: [
    { number: 564, title: "Find the Closest Palindrome", relation: "similar_to", pattern: "look for the nearest number with a property" },
    { number: 556, title: "Next Greater Element III", relation: "similar_to", pattern: "the next number that satisfies a digit rule" },
  ],
  code: python,
  commonChanges: [
    { name: "Odd digits", text: "If the digit count is odd, the answer starts with the next even digit length number." },
    { name: "Count rule", text: "Change the equality to a ratio for other balance rules." },
  ],
  patterns: [
    { name: "Scan upward", text: "Test n, n plus 1 and so on." },
    { name: "Odd even counts", text: "A number is fair when odd-position and even-position digit counts match." },
  ],
};
