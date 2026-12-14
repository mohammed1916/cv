// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template fills each hidden position greedily from the left with the largest digit that keeps the value valid.
import { python } from './algorithm';

const SIMILAR = [
  { number: 179, title: 'Largest Number', relation: 'similar_to', pattern: 'a greedy choice of the largest option at each position' },
  { number: 670, title: 'Maximum Swap', relation: 'similar_to', pattern: 'the largest digit that can be placed earlier decides the next position' },
];

export const template = {
  category: 'Greedy Digits',
  pattern: 'Fill each slot with the largest valid digit',
  templateName: 'greedy-largest-valid-fill',
  title: 'Latest 12-hour time from a pattern',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Earliest instead', text: 'Choose the smallest valid digit at each slot to get the earliest time.' },
    { name: '24-hour clock', text: 'Change the limits on the hour digits; the greedy fill is the same.' },
    { name: 'Return value', text: 'Return the list of choices made at each slot.' },
  ],
  patterns: [
    { name: 'Left slots matter more', text: 'The first hidden digit affects the value most, so it is decided first and greedily.' },
    { name: 'Limits decide the choice', text: 'Each slot is limited by the digits already fixed, so the greedy choice is always valid.' },
    { name: 'Constant work', text: 'The clock has five characters, so the fill takes constant time.' },
  ],
};
