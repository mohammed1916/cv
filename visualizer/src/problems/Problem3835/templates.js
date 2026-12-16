import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Sliding Window",
  pattern: "Count windows under a limit",
  templateName: "window-under-limit",
  title: "Count subarrays with cost less than or equal to K",
  similarProblems: [
    { number: 713, title: "Subarray Product Less Than K", relation: "similar_to", pattern: "count windows whose measure stays below a bound" },
    { number: 1438, title: "Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit", relation: "similar_to", pattern: "window that tracks the maximum and minimum" },
    { number: 2762, title: "Continuous Subarrays", relation: "similar_to", pattern: "count subarrays by the spread of the window" },
  ],
  code: python,
  commonChanges: [
    { name: "Faster maximum and minimum", text: "Use two monotone deques, then count windows ending at each right edge for O(n)." },
    { name: "Other cost", text: "Replace spread times length by the statement cost; keep shrink logic if the cost is monotone." },
    { name: "Longest instead of count", text: "Track the longest window instead of adding the number of valid starts." },
  ],
  patterns: [
    { name: "Monotone cost", text: "Cost only grows when the window grows, so a valid window stays valid when shrunk." },
    { name: "Count per right edge", text: "With a shrinking left edge, all starts from left to right are valid and add right - left + 1." },
  ],
};
