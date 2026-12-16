// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Sliding Window",
  pattern: "Sorted window",
  templateName: "problem1040-sorted-window",
  title: "Moving Stones Until Consecutive II",
  similarProblems: [
    { number: 1033, title: "Moving Stones Until Consecutive", relation: 'similar_to', pattern: "gaps between sorted stones" },
    { number: 209, title: "Minimum Size Subarray Sum", relation: 'similar_to', pattern: "window over sorted data" },
  ],
  code: python,
  commonChanges: [
    { name: "Minimum", text: "The least moves is n minus the most stones in a window of span n." },
    { name: "Maximum", text: "Drop the stone on one end, then fill the larger gap." },
  ],
  patterns: [
    { name: "Sort first", text: "Windows are meaningful only on sorted stones." },
    { name: "Corner case", text: "If n - 1 stones sit together and the last is one gap away, the answer is 2." },
  ],
};
