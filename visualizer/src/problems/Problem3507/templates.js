// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Simulate removals",
  templateName: "minimum-pair-removal-to-sort-array-i",
  title: "Minimum Pair Removal to Sort Array I",
  similarProblems: [
    { number: 3510, title: 'Minimum Pair Removal to Sort Array II', relation: 'similar_to', pattern: 'same rule with a heap for large input' },
    { number: 3523, title: 'Make Array Non-decreasing', relation: 'similar_to', pattern: 'merge neighbours until sorted' },
  ],
  code: python,
  commonChanges: [
    { name: 'Large input', text: 'A heap with a linked list picks the smallest pair in O(log n).' },
    { name: 'Largest pair', text: 'Pick the largest pair sum by flipping the comparison.' },
    { name: 'Tie rule', text: 'Break ties by leftmost index.' },
  ],
  patterns: [
    { name: "Simulate removals", text: "Repeatedly remove the adjacent pair with the smallest sum until the array is sorted." },
  ],
};
