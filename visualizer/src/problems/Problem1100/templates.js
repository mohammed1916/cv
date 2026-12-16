// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Sliding window",
  pattern: "Distinct set window",
  templateName: "problem1100-distinct-set-window",
  title: "K-length substrings with no repeated characters",
  similarProblems: [
    { number: 3, title: "Longest Substring Without Repeating Characters", relation: 'similar_to', pattern: "window with a set" },
    { number: 438, title: "Find All Anagrams in a String", relation: 'similar_to', pattern: "fixed window counts" },
  ],
  code: python,
  commonChanges: [
    { name: "Fixed k", text: "Fixed k simplifies shrinking." },
    { name: "Counts", text: "Use counts to detect duplicates fast." },
  ],
  patterns: [
    { name: "Fixed window", text: "Move both ends together." },
    { name: "Count of distinct", text: "A window is valid if its distinct count equals k." },
  ],
};
