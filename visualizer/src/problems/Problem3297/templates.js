// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 76, title: "Minimum Window Substring", relation: "similar_to", pattern: "window that must cover required letters" },
  { number: 567, title: "Permutation in String", relation: "similar_to", pattern: "window compared with a letter count" },
];

export const template = {
  category: "Sliding Window",
  pattern: "Count windows that cover the required letters",
  templateName: "window-covers-required",
  title: "Count Substrings That Can Be Rearranged to Contain a String I",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Exact count", text: "Count windows whose letters match exactly instead of covering." },
    { name: "Substring length", text: "Add a minimum length to the window." },
    { name: "Both words", text: "Count against several words, one by one." },
  ],
  patterns: [
    { name: "Two pointers", text: "Move the right end until the window covers the target, then count the starts that work." },
    { name: "Count suffix", text: "Once covered, every longer end also works, so add the remaining lengths." },
  ],
};
