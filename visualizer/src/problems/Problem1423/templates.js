// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Fixed window at the ends.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1658, title: "Minimum Operations to Reduce X to Zero", relation: "similar_to", pattern: "ends taken, middle left" },
  { number: 643, title: "Maximum Average Subarray I", relation: "similar_to", pattern: "fixed window" },
  { number: 209, title: "Minimum Size Subarray Sum", relation: "similar_to", pattern: "window sums" },
];

export const template = {
  category: "Sliding Window",
  pattern: "Fixed window at the ends",
  templateName: "fixed-window-at-the-ends",
  title: "Maximum Points You Can Obtain from Cards",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count", text: "Choose the cards that remain." },
    { name: "Window", text: "Take from the middle instead." },
  ],
  patterns: [
    { name: "Complement window", text: "Ends are the total minus a middle window." },
    { name: "Swap one at a time", text: "Move from front to back step by step." },
  ],
};
