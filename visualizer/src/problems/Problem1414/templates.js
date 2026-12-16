// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Take the largest part first.
import { python } from './algorithm';

const SIMILAR = [
  { number: 322, title: "Coin Change", relation: "similar_to", pattern: "fewest items to reach a total" },
  { number: 279, title: "Perfect Squares", relation: "similar_to", pattern: "fewest squares to reach a total" },
  { number: 1403, title: "Minimum Subsequence in Non-Increasing Order", relation: "similar_to", pattern: "greedy by largest values" },
];

export const template = {
  category: "Greedy",
  pattern: "Take the largest part first",
  templateName: "take-the-largest-part-first",
  title: "Find the Minimum Number of Fibonacci Numbers Whose Sum Is K",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Set", text: "Use a different set of values; greedy may not work." },
    { name: "Count", text: "Return the parts, not just the count." },
  ],
  patterns: [
    { name: "Largest not above", text: "Pick the biggest that fits." },
    { name: "Zeckendorf", text: "Fibonacci sums need no two neighbors." },
  ],
};
