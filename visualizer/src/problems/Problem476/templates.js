// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an all-ones mask of the same bit length, XORed with the value.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1009, title: 'Complement of Base 10 Integer', relation: 'variation_of', pattern: 'the same mask idea applied to the value in base 10 terms' },
  { number: 190, title: 'Reverse Bits', relation: 'similar_to', pattern: 'bit positions handled one at a time' },
  { number: 191, title: 'Number of 1 Bits', relation: 'similar_to', pattern: 'bit checks on a fixed-width value' },
];

export const template = {
  category: 'Bit manipulation',
  pattern: 'Mask of the lowest bits',
  templateName: 'bit-mask-complement',
  title: 'Number complement',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other width', text: 'Build the mask for a fixed number of bits instead of the bit length.' },
    { name: 'Flip one bit', text: 'Flip only one chosen bit with an XOR mask.' },
    { name: 'Return the mask', text: 'Return the mask itself rather than the flipped value.' },
  ],
  patterns: [
    { name: 'Mask of ones', text: 'A mask with the same bit length as the value has ones in every used position.' },
    { name: 'XOR flips', text: 'XOR with the all-ones mask flips each used bit.' },
    { name: 'Find the length first', text: 'The bit length gives the mask size, so no fixed width is needed.' },
  ],
};
