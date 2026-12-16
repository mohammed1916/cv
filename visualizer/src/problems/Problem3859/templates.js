import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Sliding Window",
  pattern: "Windows with exact distinct count",
  templateName: "count-subarrays-with-k-distinct-integers",
  title: "Count Subarrays With K Distinct Integers",
  similarProblems: [
    { number: 992, title: "Subarrays with K Different Integers", relation: "similar_to", pattern: "count windows with exactly k distinct values" },
    { number: 930, title: "Binary Subarrays With Sum", relation: "similar_to", pattern: "count windows by a bounded measure" },
    { number: 76, title: "Minimum Window Substring", relation: "similar_to", pattern: "window with a minimum count per value" },
  ],
  code: python,
  commonChanges: [
    { name: "At most k", text: "Count windows with at most k distinct values; at most k minus at most k-1 gives exactly k." },
    { name: "No minimum", text: "Drop the per-value minimum to get the classic exactly-k-distinct problem." },
    { name: "Linear time", text: "Use two sliding windows with frequency maps to avoid restarting from every left end." },
  ],
  patterns: [
    { name: "Grow from each left end", text: "Extend the right end and update a frequency map." },
    { name: "Two conditions", text: "A window counts only when it has k distinct values and every count meets the minimum." },
  ],
};
