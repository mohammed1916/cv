// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 3, title: "Longest Substring Without Repeating Characters", relation: 'similar_to', pattern: "window that removes conflicts" },
  { number: 1493, title: "Longest Subarray of 1's After Deleting One Element", relation: 'similar_to', pattern: "window with a rule" },
  { number: 1004, title: "Max Consecutive Ones III", relation: 'similar_to', pattern: "window with a limit" },
];

export const template = {
  category: "Sliding window",
  pattern: "Window with a running OR",
  templateName: "longest-nice-subarray",
  title: "Longest Nice Subarray",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "AND condition", text: "Change the check to a different bit rule." },
    { name: "Counting", text: "Count windows instead of the longest." },
  ],
  patterns: [
    { name: "Disjoint bits", text: "No two values may share a set bit." },
    { name: "Shrink with XOR", text: "Remove the left value from the OR with XOR." },
  ],
};
