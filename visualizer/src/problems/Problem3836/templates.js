import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Dynamic Programming",
  pattern: "Layered DP over two arrays",
  templateName: "heap-best-pairs",
  title: "Maximum score using exactly K pairs",
  similarProblems: [
    { number: 1143, title: "Longest Common Subsequence", relation: "similar_to", pattern: "DP over prefixes of two arrays" },
    { number: 1458, title: "Max Dot Product of Two Subsequences", relation: "similar_to", pattern: "pair indices in order and add a product" },
  ],
  code: python,
  commonChanges: [
    { name: "Pairs need not be increasing", text: "Drop the order constraint and sort both arrays to pair the largest values." },
    { name: "At most k pairs", text: "Take the best over all pair counts up to k." },
    { name: "Different pair score", text: "Replace the product with the new score; the table is unchanged." },
  ],
  patterns: [
    { name: "Layer by pair count", text: "dp[t][i][j] is the best score using t pairs inside the first i and j values." },
    { name: "Skip or match", text: "Each cell either skips an element of one array or matches the pair of last elements." },
  ],
};
