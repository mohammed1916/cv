// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: shrinking window.
import { python } from './algorithm'

const SIMILAR = [
  { number: 209, title: "Minimum Size Subarray Sum", relation: 'similar_to', pattern: "same shrinking window idea" },
  { number: 3, title: "Longest Substring Without Repeating Characters", relation: 'similar_to', pattern: "same shrinking window idea" },
];

export const template = {
  category: "Sliding window",
  pattern: "Shrinking window",
  templateName: "window-count-subarrays",
  title: "Subarray Product Less Than K",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Window measure", text: "Use a sum or a product and divide or subtract when the left end moves." },
    { name: "Counting", text: "Each right end adds as many runs as the window length." },
  ],
  patterns: [
    { name: "Two pointers", text: "Both ends only move forward, so the work is linear." },
    { name: "New runs per step", text: "Add right minus left plus one for every right end." },
  ],
};
