// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Sliding window",
  pattern: "Fixed window gain",
  templateName: "problem1052-fixed-window-gain",
  title: "Grumpy bookstore owner",
  similarProblems: [
    { number: 643, title: "Maximum Average Subarray I", relation: 'similar_to', pattern: "fixed-size window sum" },
    { number: 1004, title: "Max Consecutive Ones III", relation: 'similar_to', pattern: "window over a flagged array" },
  ],
  code: python,
  commonChanges: [
    { name: "Window size", text: "Change minutes to change the width of the best window." },
    { name: "Gain value", text: "Count only the entries where the flag is set." },
  ],
  patterns: [
    { name: "Base plus gain", text: "Add the always-satisfied total to the best window gain." },
    { name: "Slide by one", text: "Add the new right element and drop the left one." },
  ],
};
