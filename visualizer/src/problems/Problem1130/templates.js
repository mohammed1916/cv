// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Monotonic stack",
  pattern: "Merge smaller neighbor",
  templateName: "problem1130-merge-smaller-neighbor",
  title: "Minimum cost tree from leaf values",
  similarProblems: [
    { number: 84, title: "Largest Rectangle in Histogram", relation: 'similar_to', pattern: "monotonic stack" },
    { number: 1856, title: "Maximum Subarray Min-Product", relation: 'similar_to', pattern: "stack with neighbors" },
  ],
  code: python,
  commonChanges: [
    { name: "Stack order", text: "Keep a decreasing stack." },
    { name: "DP alternative", text: "An interval DP works for small sizes." },
  ],
  patterns: [
    { name: "Decreasing stack", text: "Pop the smaller value and multiply with its smaller neighbor." },
    { name: "Greedy proof", text: "Merging the smallest leaf is never worse." },
  ],
};
