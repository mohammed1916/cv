// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 42, title: "Trapping Rain Water", relation: "similar_to", pattern: "left and right sweeps combined" },
  { number: 238, title: "Product of Array Except Self", relation: "similar_to", pattern: "prefix and suffix passes" },
  { number: 581, title: "Shortest Unsorted Continuous Subarray", relation: "similar_to", pattern: "scan from both ends" },
];

export const template = {
  category: "Greedy",
  pattern: "Two passes",
  templateName: "candy-two-pass",
  title: "Candy",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Tie rule", text: "Equal neighbours may take the same count; change this to alter the rule." },
    { name: "Circular row", text: "For a circle, repeat the passes until nothing changes." },
  ],
  patterns: [
    { name: "Left pass", text: "Raise a child above the left neighbour when its rating is higher." },
    { name: "Right pass", text: "Raise it above the right neighbour using the maximum of both needs." },
  ],
};
