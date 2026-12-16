// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sort the scores and slide a window of length k.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1509, title: "Minimum Difference Between Largest and Smallest Value in Three Moves", relation: 'similar_to', pattern: "spread after sorting" },
  { number: 1200, title: "Minimum Absolute Difference", relation: 'similar_to', pattern: "sorting then neighbours" },
];

export const template = {
  category: "Sorting and window",
  pattern: "Sorted sliding window",
  templateName: "sorted-window-spread",
  title: "Smallest spread of k scores",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Maximum spread", text: "Take the largest window difference instead." },
    { name: "Different k", text: "Change the window length." },
  ],
  patterns: [
    { name: "Sort first", text: "The best group is contiguous after sorting." },
    { name: "Compare ends", text: "The spread is last minus first." },
  ],
};
