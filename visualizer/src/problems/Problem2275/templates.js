// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts, for each bit position, how many candidates have that bit set, since a group keeps a bit only when all its members do.
import { python } from './algorithm';

const SIMILAR = [
  { number: 201, title: 'Bitwise AND of Numbers Range', relation: 'similar_to', pattern: 'bitwise AND over values, bit by bit' },
  { number: 136, title: 'Single Number', relation: 'similar_to', pattern: 'works per bit position' },
  { number: 190, title: 'Reverse Bits', relation: 'similar_to', pattern: 'reads bits one position at a time' },
];

export const template = {
  category: 'Bit manipulation',
  pattern: 'Count set bits per position',
  templateName: 'bit-position-counts',
  title: 'Largest combination with bitwise AND greater than zero',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other threshold', text: 'Change the threshold the AND must exceed.' },
    { name: 'Return the group', text: 'Keep the members of the best bit position.' },
    { name: 'Wider values', text: 'Extend the bit count.' },
  ],
  patterns: [
    { name: 'One bit suffices', text: 'A group has a non-zero AND if one bit is set in all its members.' },
    { name: 'Count per bit', text: 'Counting each bit gives the largest group for it.' },
    { name: 'Fixed bit count', text: 'The number of bits is small and fixed.' },
  ],
};
