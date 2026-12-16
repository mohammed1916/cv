// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 3329, title: "Count Substrings With K-Frequency Characters II", relation: "similar_to", pattern: "same rule with larger input" },
  { number: 395, title: "Longest Substring with At Least K Repeating Characters", relation: "similar_to", pattern: "letter frequency inside a window" },
];

export const template = {
  category: "Sliding Window",
  pattern: "Count windows with a repeated letter",
  templateName: "window-k-frequency",
  title: "Count Substrings With K-Frequency Characters I",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Larger input", text: "Use two pointers: the left moves right while the window still has a letter at least k times." },
    { name: "Exactly k", text: "Require a letter count of exactly k instead of at least k." },
    { name: "All letters", text: "Require every letter in the window to repeat at least k times." },
  ],
  patterns: [
    { name: "Every start", text: "For each start extend the end until some letter reaches k." },
    { name: "Count the rest", text: "From that end onward every longer window also counts, so add the rest at once." },
  ],
};
