import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Dynamic Programming",
  pattern: "Peaks with least added cost",
  templateName: "cheapest-raise-index",
  title: "Minimum increase to maximize special indices",
  similarProblems: [
    { number: 198, title: "House Robber", relation: "similar_to", pattern: "choose non-adjacent positions with a DP" },
    { number: 213, title: "House Robber II", relation: "similar_to", pattern: "the same choice when the line wraps into a circle" },
    { number: 162, title: "Find Peak Element", relation: "similar_to", pattern: "local maxima in an array" },
  ],
  code: python,
  commonChanges: [
    { name: "Circular line", text: "Treat the ends as neighbours and try both choices for the first position." },
    { name: "Maximum raise", text: "Keep the count the same but choose the cost to be the largest instead of the smallest." },
    { name: "Exactly k peaks", text: "Store the number of peaks as a dimension of the DP." },
  ],
  patterns: [
    { name: "Cost to be a peak", text: "An interior index costs max(0, max(neighbours) + 1 - value)." },
    { name: "Count first, then cost", text: "Compare by the largest peak count and, on ties, by the smallest total cost." },
  ],
};
