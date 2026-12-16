import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Dynamic Programming",
  pattern: "Length per AND value",
  templateName: "problem3825-main",
  title: "Longest Strictly Increasing Subsequence With Non-Zero Bitwise AND",
  similarProblems: [
    { number: 300, title: "Longest Increasing Subsequence", relation: "variation_of", pattern: "extend an increasing run ending at each index" },
    { number: 673, title: "Number of Longest Increasing Subsequence", relation: "similar_to", pattern: "store extra information per ending index in an LIS table" },
  ],
  code: python,
  commonChanges: [
    { name: "Non-strict order", text: "Use <= for the comparison to allow equal values in the subsequence." },
    { name: "Other combine operator", text: "Replace AND with OR or GCD; the dictionary key becomes that combined value." },
    { name: "Per-bit tables", text: "Because the AND must stay non-zero, one table per set bit can replace the per-value table." },
  ],
  patterns: [
    { name: "State per ending index", text: "Keep a map from each reachable AND value to the best length ending at the current index." },
    { name: "Skip zero", text: "Track all values but only count lengths whose AND is non-zero in the answer." },
  ],
};
