import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Dynamic Programming",
  pattern: "Layered partition DP",
  templateName: "minimum-partition-score-ii",
  title: "Minimum Partition Score II",
  similarProblems: [
    { number: 410, title: "Split Array Largest Sum", relation: "similar_to", pattern: "split an array into exactly k contiguous parts" },
    { number: 813, title: "Largest Sum of Averages", relation: "similar_to", pattern: "k-layer DP over prefixes with a block score" },
    { number: 3826, title: "Minimum Partition Score", relation: "variation_of", pattern: "the same task in its earlier form" },
  ],
  code: python,
  commonChanges: [
    { name: "Different block cost", text: "Replace the triangular cost by the new cost of a block sum." },
    { name: "Convex speed-up", text: "If the cost is convex, use divide and conquer optimisation to cut the inner loop." },
    { name: "At most k blocks", text: "Take the best over every number of blocks up to k." },
  ],
  patterns: [
    { name: "Layer by block count", text: "dp[j][i] is the best cost for the first i values using j blocks." },
    { name: "Prefix sums", text: "Every block sum comes from a difference of two prefix sums." },
  ],
};
