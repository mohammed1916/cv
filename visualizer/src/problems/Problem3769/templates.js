// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: 'Sorting',
  pattern: 'Sort by a derived key',
  templateName: "sort-integers-by-binary-reflection",
  title: "Sort Integers by Binary Reflection",
  similarProblems: [
    { number: 1356, title: 'Sort Integers by The Number of 1 Bits', relation: 'similar_to', pattern: 'sort by a bit-derived key with a tie-break' },
    { number: 190, title: 'Reverse Bits', relation: 'similar_to', pattern: 'reverse the binary digits of a number' },
  ],
  code: python,
  commonChanges: [
    { name: 'Descending order', text: 'Sort by the reversed value in descending order and keep the tie-break.' },
    { name: 'Fixed width', text: 'Reverse in a fixed width, such as 32 bits, if leading zeros matter.' },
  ],
  patterns: [
    { name: 'Key and tie-break', text: 'Sort by (reflected value, original value).' },
    { name: 'Edge case', text: 'Zero reflects to zero.' },
  ],
};
