// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Sort per query',
  templateName: 'problem2343-main',
  title: 'Query Kth Smallest Trimmed Number',
  similarProblems: [
    { number: 1356, title: "Sort Integers by The Number of 1 Bits", relation: "similar_to", pattern: "sort by a derived key and then by value" },
    { number: 1636, title: "Sort Array by Increasing Frequency", relation: "similar_to", pattern: "sort with a secondary tie-break" },
    { number: 164, title: "Maximum Gap", relation: "similar_to", pattern: "digit-based ordering in a sort" },
  ],
  code: python,
  commonChanges: [
    { name: "Digit trim", text: "Compare trimmed strings, since leading zeros after the trim still count in order." },
    { name: "Many queries", text: "For many queries with the same trim, sort once per distinct trim and reuse it." },
  ],
  patterns: [
    { name: "Trim then sort", text: "Keep the last digits of each number, sort by that and by index." },
    { name: "Kth by position", text: "Take the index at the kth place of the sorted list." },
  ],
};
