// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Binary Search",
  pattern: "Capped sum search",
  templateName: "problem1300-main",
  title: "Sum of Mutated Array Closest to Target",
  similarProblems: [
    {
      "number": 875,
      "title": "Koko Eating Bananas",
      "relation": "similar_to",
      "pattern": "monotone sum with a cap"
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
    { name: "Tie rule", text: "Prefer the larger cap on a tie by changing the comparison." },
    { name: "Sorted prefix sums", text: "Sort and use prefix sums to compute each capped sum quickly." },
  ],
  patterns: [
    { name: "Sum grows with the cap", text: "The capped sum never falls as the cap rises." },
    { name: "Compare two neighbours", text: "Check the best cap and the next one." },
  ],
};
