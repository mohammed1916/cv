// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is carry from the low bit: even steps halve the number, and an odd step adds one, which carries through the trailing ones.
import { python } from './algorithm';

const SIMILAR = [
  { number: 191, title: 'Number of 1 Bits', relation: 'similar_to', pattern: 'bit counting on a binary representation' },
  { number: 338, title: 'Counting Bits', relation: 'similar_to', pattern: 'a bit-by-bit rule from the lower bit' },
  { number: 2220, title: 'Minimum Bit Flips to Convert Number', relation: 'similar_to', pattern: 'bits compared from the low end' },
];

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Carry from the low bit',
  templateName: 'binary-carry',
  title: 'Steps to reduce a binary number to one',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Simulate', text: 'Repeat the even and odd rules on the integer directly; it is simpler and fine for a small input.' },
    { name: 'Single scan', text: 'Scan the string from the right, counting the carry, in one pass.' },
    { name: 'Count the bits', text: 'The answer follows from the length and the number of ones.' },
  ],
  patterns: [
    { name: 'Low bit decides', text: 'The last bit alone decides whether the step halves or adds one.' },
    { name: 'Carry runs over ones', text: 'Adding one to a trailing run of ones clears it and sets a carry.' },
    { name: 'Single pass from the right', text: 'The carry state is all that is kept between bits.' },
  ],
};
