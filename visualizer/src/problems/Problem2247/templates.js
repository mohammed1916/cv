// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Bitmask dynamic programming over visited cities",
  templateName: "maximum-cost-of-trip-with-k-highways",
  title: "Maximum Cost of Trip With K Highways",
  similarProblems: [
    { number: 847, title: "Shortest Path Visiting All Nodes", relation: "similar_to", pattern: "state is a visited-set mask plus the current node" },
    { number: 943, title: "Find the Shortest Superstring", relation: "similar_to", pattern: "bitmask DP over which items are used and the last one chosen" },
    { number: 1125, title: "Smallest Sufficient Team", relation: "similar_to", pattern: "bitmask DP over a set of covered items" },
  ],
  code: python,
  commonChanges: [
    { name: "Revisits allowed", text: "If a city may be visited again, the mask no longer bounds the walk, so use a plain DP over the step count." },
    { name: "Minimize instead", text: "Swap max for min and start from infinity to find the cheapest trip." },
  ],
  patterns: [
    { name: "Mask plus end city", text: "The state is which cities are used and which one the trip ends at." },
    { name: "Extend one edge", text: "Add a highway only to a city not in the mask, and stop growing at k plus one cities." },
  ],
};
