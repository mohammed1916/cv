import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Hash Table",
  pattern: "Right-to-left running tally",
  templateName: "positions-per-value",
  title: "Delayed count of equal elements",
  similarProblems: [
    { number: 219, title: "Contains Duplicate II", relation: "similar_to", pattern: "compare values that are at most a fixed distance apart" },
    { number: 1512, title: "Number of Good Pairs", relation: "similar_to", pattern: "count equal values with a running map" },
  ],
  code: python,
  commonChanges: [
    { name: "Count to the left", text: "Sweep left to right and count equal values at least k+1 places behind." },
    { name: "Distance bound", text: "Use a distance of at most k instead of at least, and remove old entries as the window moves." },
    { name: "Total only", text: "Sum the counts if a single total is asked." },
  ],
  patterns: [
    { name: "Delayed insertion", text: "Add nums[i + k + 1] to the tally before reading the count for index i." },
    { name: "Edge cases", text: "Indices without a value k+1 ahead get count 0." },
  ],
};
