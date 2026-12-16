// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Alternating run length",
  templateName: "problem978-alternating-run-length",
  title: "Longest Turbulent Subarray",
  similarProblems: [
    { number: 53, title: "Maximum Subarray", relation: 'similar_to', pattern: "best run ending here" },
    { number: 376, title: "Wiggle Subsequence", relation: 'similar_to', pattern: "alternating rises and falls" },
    { number: 845, title: "Longest Mountain in Array", relation: 'similar_to', pattern: "run lengths from neighbour comparisons" },
  ],
  code: python,
  commonChanges: [
    { name: "Equal values", text: "An equal neighbour resets the run to length one." },
    { name: "Direction", text: "Compare the sign of this step with the last step." },
  ],
  patterns: [
    { name: "Run ending here", text: "Keep the length of the turbulent run ending at the current index." },
    { name: "Reset or extend", text: "Extend when the sign flips, else start a new run." },
  ],
};
