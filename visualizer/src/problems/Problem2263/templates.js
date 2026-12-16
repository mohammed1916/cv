// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Dynamic programming over candidate values',
  templateName: 'problem2263-main',
  title: 'Make Array Non-decreasing or Non-increasing',
  similarProblems: [
    { number: 1187, title: "Make Array Strictly Increasing", relation: "similar_to", pattern: "DP where the target values come from a candidate set" },
    { number: 1827, title: "Minimum Operations to Make the Array Increasing", relation: "similar_to", pattern: "cost of raising values to fit an order" },
  ],
  code: python,
  commonChanges: [
    { name: "Strict order", text: "For strictly increasing, subtract the index from each value first, then solve the non-decreasing case." },
    { name: "Sorted targets", text: "Only original values need to be tried as targets, so sort their distinct values to bound the table." },
  ],
  patterns: [
    { name: "Run twice", text: "Solve the non-decreasing case, then reverse the array to solve the non-increasing case." },
    { name: "Prefix minimum", text: "Keep the cheapest cost over all smaller targets as the scan moves up, so each step is constant time." },
  ],
};
