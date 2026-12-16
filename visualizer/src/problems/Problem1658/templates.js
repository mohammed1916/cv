// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Complement window.
import { python } from './algorithm';

const SIMILAR = [
  { number: 209, title: "Minimum Size Subarray Sum", relation: 'similar_to', pattern: "window with a target sum" },
  { number: 1423, title: "Maximum Points You Can Obtain from Cards", relation: 'similar_to', pattern: "ends are the complement of a middle window" },
];

export const template = {
  category: "Sliding Window",
  pattern: "Complement window",
  templateName: 'problem1658-main',
  title: "Minimum Operations to Reduce X to Zero",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Target flip", text: "Use the middle target total minus x and maximize the length." },
    { name: "Zeros or negatives", text: "With non positive values use prefix sums and a map." },
  ],
  patterns: [
    { name: "Complement thinking", text: "Removing from the ends equals keeping a middle block." },
    { name: "Shrink while over", text: "Move the left pointer when the sum exceeds the target." },
  ],
};
