// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Compare neighbouring bits.
import { python } from './algorithm';

const SIMILAR = [
  { number: 191, title: 'Number of 1 Bits', relation: 'similar_to', pattern: 'reads the bits of a number' },
  { number: 231, title: 'Power of Two', relation: 'similar_to', pattern: 'tests a bit pattern of a number' },
  { number: 190, title: 'Reverse Bits', relation: 'similar_to', pattern: 'walks over the bits of an integer' },
];

export const template = {
  category: 'Bit manipulation',
  pattern: 'Compare neighbouring bits',
  templateName: 'compare-neighbour-bits',
  title: 'Binary Number with Alternating Bits',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'XOR trick', text: 'XOR n with n shifted right; the result must be all ones.' },
    { name: 'Other pattern', text: 'Replace the rule with another bit pattern test.' },
  ],
  patterns: [
    { name: 'Shift and compare', text: 'Shift right and compare the last two bits each time.' },
    { name: 'Early stop', text: 'Stop at the first equal pair.' },
  ],
};
