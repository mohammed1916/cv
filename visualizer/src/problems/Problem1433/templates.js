// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sorted column comparison.
import { python } from './algorithm';

const SIMILAR = [
  { number: 242, title: "Valid Anagram", relation: 'similar_to', pattern: "sorted or counted letters of two strings" },
  { number: 455, title: "Assign Cookies", relation: 'similar_to', pattern: "matching sorted values greedily" },
];

export const template = {
  category: "Sorting",
  pattern: "Sorted column comparison",
  templateName: "sorted-dominance",
  title: "Check If a String Can Break Another String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Counts instead of sort", text: "Use letter counts with a running total for linear time." },
    { name: "Strict order", text: "Require every column to be strictly larger." },
  ],
  patterns: [
    { name: "Sort both", text: "Sorting makes a column comparison decisive." },
    { name: "Two directions", text: "Test both orderings and accept either." },
  ],
};
