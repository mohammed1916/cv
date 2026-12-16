// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Binary search",
  pattern: "Missing count at index",
  templateName: "problem1060-missing-count-at-index",
  title: "Missing element in sorted array",
  similarProblems: [
    { number: 268, title: "Missing Number", relation: 'similar_to', pattern: "find what is absent from a range" },
    { number: 1539, title: "Kth Missing Positive Number", relation: 'similar_to', pattern: "count gaps by index and value" },
  ],
  code: python,
  commonChanges: [
    { name: "Count formula", text: "Missing before index i equals value at i minus first value minus i." },
    { name: "Out of range", text: "If k is beyond the last gap, step past the last element." },
  ],
  patterns: [
    { name: "Gap counting", text: "Compare value gaps with index gaps." },
    { name: "Binary search on count", text: "The missing count is non-decreasing, so binary search finds the position." },
  ],
};
