// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sort with a composite key: bit count first, value second.
import { python } from './algorithm';

const SIMILAR = [
  { number: 191, title: 'Number of 1 Bits', relation: 'similar_to', pattern: 'counting set bits in a value' },
  { number: 338, title: 'Counting Bits', relation: 'similar_to', pattern: 'bit counts reused for a range of numbers' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a comparison key applied to each value' },
];

export const template = {
  category: 'Bit manipulation',
  pattern: 'Sort by a bit count then value',
  templateName: 'bit-count-sort',
  title: 'Sort integers by the number of 1 bits',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other key', text: 'Sort by a different key, keeping the same tie rule.' },
    { name: 'Counting sort', text: 'Bucket values by bit count instead of a comparison sort.' },
    { name: 'Stable order', text: 'Keep the original order among equal keys.' },
  ],
  patterns: [
    { name: 'Key is a pair', text: 'Each value gets the key bit count then the value itself.' },
    { name: 'Ties use value', text: 'Equal bit counts are ordered by the value.' },
    { name: 'Count bits once', text: 'The bit count is computed once per value.' },
  ],
};
