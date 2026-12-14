// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps a count of each parity mask, so a substring is valid when its mask differs from an earlier one by at most one bit.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1542, title: 'Find Longest Awesome Substring', relation: 'variation_of', pattern: 'the same parity mask with a prefix count' },
  { number: 1371, title: 'Find the Longest Substring Containing Vowels in Even Counts', relation: 'similar_to', pattern: 'a parity mask over prefixes' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a map of earlier values to check a complement' },
];

export const template = {
  category: 'Bitmask prefix',
  pattern: 'Parity mask counting',
  templateName: 'parity-mask-prefix-count',
  title: 'Count wonderful substrings',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Alphabet size', text: 'Change the number of letters in the mask.' },
    { name: 'Even only', text: 'Check for masks that are equal, not one bit apart.' },
    { name: 'Longest', text: 'Store the first position of each mask for the longest substring.' },
  ],
  patterns: [
    { name: 'Mask is the state', text: 'The parity of each letter count fits in one number.' },
    { name: 'One bit allowed', text: 'Comparing a mask with each one-bit flip checks the odd-letter condition.' },
    { name: 'Count earlier masks', text: 'A count map of earlier masks gives every answer in one pass.' },
  ],
};
