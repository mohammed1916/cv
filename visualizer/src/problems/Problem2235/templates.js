// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template adds two integers with bit operations, carrying the bits that overlap until no carry remains.
import { python } from './algorithm';

const SIMILAR = [
  { number: 371, title: 'Sum of Two Integers', relation: 'variation_of', pattern: 'the same bitwise add with carry' },
  { number: 136, title: 'Single Number', relation: 'similar_to', pattern: 'uses exclusive-or on values' },
  { number: 190, title: 'Reverse Bits', relation: 'similar_to', pattern: 'works on the individual bits of a number' },
];

export const template = {
  category: 'Bit manipulation',
  pattern: 'Add with carry bits',
  templateName: 'bitwise-add-carry',
  title: 'Sum of two integers',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Subtraction', text: 'Negate one input and add.' },
    { name: 'Negative values', text: 'Mask the values to a fixed width.' },
    { name: 'Many values', text: 'Add in a loop over the values.' },
  ],
  patterns: [
    { name: 'Xor is the sum', text: 'Exclusive-or adds bits without a carry.' },
    { name: 'And gives the carry', text: 'Bits set in both values produce the carry.' },
    { name: 'Repeat until no carry', text: 'The carry shifts left and repeats.' },
  ],
};
