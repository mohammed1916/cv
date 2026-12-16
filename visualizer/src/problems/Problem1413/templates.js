// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Lowest prefix.
import { python } from './algorithm';

const SIMILAR = [
  { number: 53, title: "Maximum Subarray", relation: "similar_to", pattern: "prefix sums and extremes" },
  { number: 724, title: "Find Pivot Index", relation: "similar_to", pattern: "running sums" },
  { number: 1480, title: "Running Sum of 1d Array", relation: "similar_to", pattern: "prefix sums" },
];

export const template = {
  category: "Prefix Sums",
  pattern: "Lowest prefix",
  templateName: "lowest-prefix",
  title: "Minimum Value to Get Positive Step by Step Sum",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Bound", text: "Keep the sum above another bound." },
    { name: "Return", text: "Return the whole path of sums." },
  ],
  patterns: [
    { name: "Track the minimum", text: "The lowest prefix sets the start." },
    { name: "Floor of one", text: "The answer is at least one." },
  ],
};
