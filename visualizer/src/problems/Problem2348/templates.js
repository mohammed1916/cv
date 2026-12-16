// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1752, title: "Check if Array Is Sorted and Rotated", relation: 'similar_to', pattern: "scan for runs" },
  { number: 485, title: "Max Consecutive Ones", relation: 'similar_to', pattern: "track a streak" },
  { number: 1446, title: "Consecutive Characters", relation: 'similar_to', pattern: "longest repeated run" },
];

export const template = {
  category: "Array",
  pattern: "Running streak",
  templateName: "number-of-zero-filled-subarrays",
  title: "Number of Zero-Filled Subarrays",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other value", text: "Count runs of another value." },
    { name: "Longest only", text: "Track the longest streak instead of the sum." },
  ],
  patterns: [
    { name: "Streak length", text: "A streak of length L adds L new subarrays." },
    { name: "Reset", text: "Any other value resets the streak to zero." },
  ],
};
