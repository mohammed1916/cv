// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Row-by-row masks with compatibility.
import { python } from './algorithm';

const SIMILAR = [
  { number: 464, title: "Can I Win", relation: "similar_to", pattern: "a bitmask state over a small set" },
  { number: 526, title: "Beautiful Arrangement", relation: "similar_to", pattern: "a mask of used positions" },
  { number: 51, title: "N-Queens", relation: "similar_to", pattern: "placements constrained by earlier rows" },
];

export const template = {
  category: "Bitmask DP",
  pattern: "Row-by-row masks with compatibility",
  templateName: "row-by-row-masks-with-compatibility",
  title: "Maximum Students Taking Exam",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Visibility rule", text: "Change which neighboring seats conflict." },
    { name: "Objective", text: "Count seatings instead of maximizing students." },
  ],
  patterns: [
    { name: "Row state", text: "Only the previous row's mask matters to the next row." },
    { name: "Mask checks", text: "Shifts and ANDs test conflicts in constant time." },
  ],
};
