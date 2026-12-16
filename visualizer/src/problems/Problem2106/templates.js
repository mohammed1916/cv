// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Collect the most fruit on a number line when you may take at most k steps from a start.
import { python } from './algorithm';

const SIMILAR = [
  { number: 904, title: "Fruit Into Baskets", relation: 'similar_to', pattern: "window under a constraint" },
  { number: 1423, title: "Maximum Points You Can Obtain from Cards", relation: 'similar_to', pattern: "take from both ends" },
  { number: 209, title: "Minimum Size Subarray Sum", relation: 'similar_to', pattern: "window with a running total" },
];

export const template = {
  category: "Sliding window",
  pattern: "Window with a travel cost",
  templateName: "window-with-route-cost",
  title: "Maximum Fruits Harvested After at Most K Steps",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different budget", text: "Change the route-cost formula only." },
    { name: "Weighted steps", text: "Scale the position gap by the step cost." },
  ],
  patterns: [
    { name: "Expand and shrink", text: "Move the right edge, then pull in the left while the cost is too high." },
    { name: "Cost formula", text: "Compare going left first with going right first and use the cheaper." },
  ],
};
