// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Advance pointers together and keep a value when all arrays show it.
import { python } from './algorithm';

const SIMILAR = [
  { number: 349, title: "Intersection of Two Arrays", relation: 'similar_to', pattern: "common values of two arrays" },
  { number: 1213, title: "Intersection of Three Sorted Arrays", relation: 'similar_to', pattern: "pointers across sorted arrays" },
];

export const template = {
  category: "Pointers and counting",
  pattern: "Advance the smallest pointer",
  templateName: "multi-array-intersection",
  title: "Common values in sorted arrays",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count instead of pointers", text: "Count how many arrays contain each value and keep those with the full count." },
    { name: "More arrays", text: "Add another pointer; the minimum-value rule is unchanged." },
  ],
  patterns: [
    { name: "Pointer at the minimum", text: "Only the smallest current value can be moved safely." },
    { name: "Equal heads", text: "All pointers on the same value means the value is common." },
  ],
};
