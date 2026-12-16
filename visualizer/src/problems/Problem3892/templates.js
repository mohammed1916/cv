import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Dynamic Programming",
  pattern: "Choose k non-adjacent peaks on a ring",
  templateName: "cheapest-k-positions",
  title: "Minimum operations to achieve at least K peaks",
  similarProblems: [
    { number: 213, title: "House Robber II", relation: "similar_to", pattern: "non-adjacent choice on a circular array" },
    { number: 198, title: "House Robber", relation: "similar_to", pattern: "choose non-adjacent positions" },
    { number: 162, title: "Find Peak Element", relation: "similar_to", pattern: "local maxima in an array" },
  ],
  code: python,
  commonChanges: [
    { name: "Line instead of ring", text: "Do not wrap; the end positions have only one neighbour." },
    { name: "At most k peaks", text: "Take the best over all counts up to k." },
    { name: "Efficient version", text: "A DP over positions and peak count replaces the subset search." },
  ],
  patterns: [
    { name: "Bump cost", text: "Making a position a peak costs max(0, max(neighbours) + 1 - value)." },
    { name: "Feasibility", text: "On a ring of n values at most n // 2 peaks fit, so a larger k is impossible." },
  ],
};
