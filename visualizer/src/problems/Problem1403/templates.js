// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Take the largest first.
import { python } from './algorithm';

const SIMILAR = [
  { number: 561, title: "Array Partition", relation: "similar_to", pattern: "sort, then pick by position" },
  { number: 455, title: "Assign Cookies", relation: "similar_to", pattern: "greedy after sorting" },
  { number: 1710, title: "Maximum Units on a Truck", relation: "similar_to", pattern: "pick the best value first" },
];

export const template = {
  category: "Greedy Selection",
  pattern: "Take the largest first",
  templateName: "take-the-largest-first",
  title: "Minimum Subsequence in Non-Increasing Order",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Target", text: "Stop at a different threshold." },
    { name: "Order", text: "Sort ascending to get the opposite choice." },
  ],
  patterns: [
    { name: "Largest first", text: "The fewest picks come from the largest values." },
    { name: "Running sum", text: "Compare to the remaining total." },
  ],
};
