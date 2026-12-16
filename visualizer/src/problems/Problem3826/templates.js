import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Dynamic Programming",
  pattern: "Layered partition DP",
  templateName: "partition-dp-segment",
  title: "Minimum partition score",
  similarProblems: [
    { number: 410, title: "Split Array Largest Sum", relation: "similar_to", pattern: "split an array into exactly k contiguous parts" },
    { number: 813, title: "Largest Sum of Averages", relation: "similar_to", pattern: "k-layer DP over prefixes with a block score" },
    { number: 1043, title: "Partition Array for Maximum Sum", relation: "similar_to", pattern: "DP over the end of each block" },
  ],
  code: python,
  commonChanges: [
    { name: "Different block cost", text: "Replace the triangular cost by the new cost of a block sum; the table shape stays." },
    { name: "Fewer layers", text: "Use at most k blocks by taking the best over all layer counts." },
    { name: "Speed-up", text: "If the cost is convex, a divide and conquer or convex hull speed-up removes the inner loop." },
  ],
  patterns: [
    { name: "Layer by block count", text: "dp[j][i] is the best cost for the first i values in exactly j blocks." },
    { name: "Prefix sums", text: "Prefix sums give each candidate block sum in constant time." },
  ],
};
