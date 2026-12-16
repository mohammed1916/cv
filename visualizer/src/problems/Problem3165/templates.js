// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 198, title: "House Robber", relation: "similar_to", pattern: "best non-adjacent sum with a skip and take state" },
  { number: 307, title: "Range Sum Query - Mutable", relation: "similar_to", pattern: "point updates followed by a query" },
];

export const template = {
  category: "Segment Tree",
  pattern: "House-robber pass after each point update",
  templateName: "nonadjacent-sum-point-updates",
  title: "Maximum Sum of Subsequence With Non-adjacent Elements",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Faster updates", text: "Store skip and take pairs in a segment tree, so each update repairs one path instead of rescanning." },
    { name: "Subarray query", text: "Query a range of the tree to get the best non-adjacent sum of a slice." },
    { name: "Modulo", text: "Take the running total of answers modulo the stated number." },
  ],
  patterns: [
    { name: "Two states", text: "Track the best total when the last item is skipped and when it is taken." },
    { name: "Update then solve", text: "Apply the point change, then recompute the best sum for the new array." },
    { name: "Sum of answers", text: "Add the answer after every query to the running total." },
  ],
};
