// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Binary Search",
  pattern: "Binary search on the answer",
  templateName: "problem1283-main",
  title: "Find the Smallest Divisor Given a Threshold",
  similarProblems: [
    {
      "number": 875,
      "title": "Koko Eating Bananas",
      "relation": "similar_to",
      "pattern": "binary search with a ceiling sum"
    },
    {
      "number": 1011,
      "title": "Capacity To Ship Packages Within D Days",
      "relation": "similar_to",
      "pattern": "monotone feasibility check"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Different cost", text: "Change the check function to match the new cost." },
    { name: "Search bounds", text: "Use 1 and the maximum value as bounds." },
  ],
  patterns: [
    { name: "Monotone predicate", text: "Increasing the divisor never raises the sum." },
    { name: "Ceiling division", text: "Round each quotient up." },
  ],
};
