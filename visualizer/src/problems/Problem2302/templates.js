// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 713, title: "Subarray Product Less Than K", relation: 'similar_to', pattern: "positive values keep the window monotone" },
  { number: 209, title: "Minimum Size Subarray Sum", relation: 'similar_to', pattern: "shrink the window from the left" },
  { number: 3, title: "Longest Substring Without Repeating Characters", relation: 'similar_to', pattern: "two-pointer window" },
];

export const template = {
  category: "Sliding window",
  pattern: "Shrink while the score is too large",
  templateName: "count-subarrays-with-score-less-than-k",
  title: "Count Subarrays With Score Less Than K",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Product score", text: "Replace the sum with a product." },
    { name: "Count windows", text: "Add the window length at each right end." },
  ],
  patterns: [
    { name: "Monotone window", text: "Positive values mean a longer window has a larger score." },
    { name: "Add length", text: "Each right end adds as many subarrays as the window length." },
  ],
};
