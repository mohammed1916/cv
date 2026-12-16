// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Segment tree over values",
  templateName: "longest-increasing-subsequence-ii",
  title: "Longest Increasing Subsequence II",
  similarProblems: [
    { number: 2370, title: "Longest Ideal Subsequence", relation: "similar_to", pattern: "best earlier value within a bounded difference" },
    { number: 300, title: "Longest Increasing Subsequence", relation: "similar_to", pattern: "longest chain by increasing values" },
    { number: 307, title: "Range Sum Query - Mutable", relation: "similar_to", pattern: "segment tree with point update and range query" },
  ],
  code: python,
  commonChanges: [
    { name: "Range of values", text: "The tree must cover the whole value range, so size it from the maximum value." },
    { name: "Min instead", text: "Query a range minimum for a shortest-chain variation." },
  ],
  patterns: [
    { name: "Query then update", text: "For each number query the max over the allowed window below it, add one, and update." },
    { name: "Global best", text: "The answer is the largest value written to the tree." },
  ],
};
