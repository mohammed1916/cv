// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Interval DP",
  templateName: "problem1000-interval-dp",
  title: "Minimum Cost to Merge Stones",
  similarProblems: [
    { number: 312, title: "Burst Balloons", relation: 'similar_to', pattern: "interval split DP" },
    { number: 1039, title: "Minimum Score Triangulation of Polygon", relation: 'similar_to', pattern: "interval split with prefix cost" },
    { number: 516, title: "Longest Palindromic Subsequence", relation: 'similar_to', pattern: "interval table" },
  ],
  code: python,
  commonChanges: [
    { name: "Merge count", text: "A range can collapse only if its length minus one is a multiple of k - 1." },
    { name: "Extra cost", text: "Add the range sum when a range fully collapses into one pile." },
  ],
  patterns: [
    { name: "Prefix sums", text: "Use prefix sums for the cost of merging a range." },
    { name: "Try every split", text: "Combine two sub-ranges at each split point." },
  ],
};
