// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Sorting",
  pattern: "Sort then split",
  templateName: "problem910-sort-then-split",
  title: "Smallest Range II",
  similarProblems: [
    { number: 908, title: "Smallest Range I", relation: 'similar_to', pattern: "spread after shifting each value within k" },
    { number: 1509, title: "Minimum Difference Between Largest and Smallest Value in Three Moves", relation: 'similar_to', pattern: "sorted ends decide the answer" },
  ],
  code: python,
  commonChanges: [
    { name: "Shift rule", text: "If each value may only move toward the middle, the split point changes but the sorted scan stays." },
    { name: "Candidate check", text: "Compare the new high and low at each split, not only the global extremes." },
  ],
  patterns: [
    { name: "Prefix up, suffix down", text: "After sorting, a split sends the small half up and the large half down." },
    { name: "Boundary pair", text: "Only the values next to the split and the two ends can set the range." },
  ],
};
