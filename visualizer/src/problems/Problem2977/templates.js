import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: "String",
  pattern: "String approach",
  templateName: "minimum-cost-to-convert-string-ii",
  title: "Minimum Cost to Convert String II",
  similarProblems: [
    { number: 2976, title: "Minimum Cost to Convert String I", relation: "variation_of", pattern: "single-letter conversions" },
    { number: 139, title: "Word Break", relation: "similar_to", pattern: "prefix DP over cut points" },
  ],
  code: python,
  commonChanges: [
    { name: "Single letters", text: "Restrict the rule strings to length 1 to get the simpler version." },
    { name: "Large alphabet", text: "Use a dict from string to id before running Floyd-Warshall." },
  ],
  patterns: [
    { name: "Minimum Cost to Convert String II", text: "Run Floyd-Warshall over every distinct rule string, then let a prefix DP choose where to cut source and target into convertible pieces." },
    { name: "Floyd-Warshall", text: "Compute the cheapest conversion between every pair of rule strings." },
    { name: "Cut points", text: "dp[i] is the cheapest prefix cost; a piece can end at i only when source and target substrings are rule strings." },
  ],
};
