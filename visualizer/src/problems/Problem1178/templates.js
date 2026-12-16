// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1239, title: 'Maximum Length of a Concatenated String with Unique Characters', relation: 'similar_to', pattern: 'subset enumeration over masks' },
  { number: 78, title: 'Subsets', relation: 'similar_to', pattern: 'subset enumeration over masks' },
  { number: 318, title: 'Maximum Product of Word Lengths', relation: 'similar_to', pattern: 'subset enumeration over masks' },
];

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Subset enumeration over masks',
  templateName: 'mask-subset-count',
  title: 'Number of Valid Words for Each Puzzle',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Required letter', text: 'Force one bit set in every subset tested.' },
    { name: 'Counting', text: 'Store word mask counts in a map.' },
  ],
  patterns: [
    { name: 'Hash of masks', text: 'Count each distinct mask once.' },
    { name: 'Submask loop', text: 'Iterate submasks with (s - 1) & mask.' },
  ],
};
