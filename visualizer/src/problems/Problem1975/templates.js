// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts the negative cells and keeps the smallest magnitude, since pairs of sign flips can cancel all but one negative.
import { python } from './algorithm';

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'a running choice over signed values' },
  { number: 238, title: 'Product of Array Except Self', relation: 'similar_to', pattern: 'a single pass that tracks a sign or product' },
  { number: 121, title: 'Best Time to Buy and Sell Stock', relation: 'similar_to', pattern: 'a running best over a sequence' },
];

export const template = {
  category: 'Greedy on parity',
  pattern: 'Count negatives, keep the smallest magnitude',
  templateName: 'parity-negatives-smallest',
  title: 'Maximum matrix sum with sign flips',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different operation', text: 'Change which pairs can be flipped; the parity count is the idea.' },
    { name: 'Zero cell', text: 'A zero cell lets an odd count of negatives vanish.' },
    { name: 'Smallest only', text: 'Track only the smallest magnitude.' },
  ],
  patterns: [
    { name: 'Parity of negatives', text: 'With an even number of negatives every value can become positive.' },
    { name: 'Keep the smallest', text: 'With an odd count, the smallest magnitude is the one left negative.' },
    { name: 'One pass', text: 'Magnitudes and signs are read once.' },
  ],
};
