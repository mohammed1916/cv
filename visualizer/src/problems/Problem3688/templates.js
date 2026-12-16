// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Single pass OR',
  templateName: "bitwise-or-of-even-numbers-in-an-array",
  title: "Bitwise OR of Even Numbers in an Array",
  similarProblems: [
    { number: 1486, title: 'XOR Operation in an Array', relation: 'similar_to', pattern: 'combine values with a bit operation in one pass' },
    { number: 2425, title: 'Bitwise XOR of All Pairings', relation: 'similar_to', pattern: 'fold a list with a bitwise operator' },
  ],
  code: python,
  commonChanges: [
    { name: 'Odd values', text: 'Filter odd numbers instead by testing x % 2 == 1.' },
    { name: 'AND or XOR', text: 'Swap the OR for AND or XOR, and start from all ones for AND.' },
  ],
  patterns: [
    { name: 'Identity value', text: 'Start from zero, the identity for OR, so an empty set gives zero.' },
    { name: 'Edge case', text: 'No even numbers means the answer is 0.' },
  ],
};
