// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is encode-then-deduplicate: map each word to its code string and count the distinct strings in a set.
import { python } from './algorithm';

const SIMILAR = [
  { number: 929, title: 'Unique Email Addresses', relation: 'similar_to', pattern: 'normalise each address, then count distinct results in a set' },
  { number: 49, title: 'Group Anagrams', relation: 'similar_to', pattern: 'a canonical key per item collected in a map' },
  { number: 217, title: 'Contains Duplicate', relation: 'similar_to', pattern: 'a set detects a repeated value' },
];

export const template = {
  category: 'Hash Table',
  pattern: 'Encode then count distinct',
  templateName: 'encode-then-distinct',
  title: 'Unique morse code words',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Sorted keys', text: 'Sort the encoded strings instead of using a set when order matters for the output.' },
    { name: 'Count by key', text: 'Use a dictionary of counts when each distinct code should be reported with its frequency.' },
    { name: 'Longer alphabets', text: 'Replace the lookup table; the encode and set steps stay the same.' },
  ],
  patterns: [
    { name: 'Lookup per letter', text: 'A fixed table turns each letter into its code, so a word is a concatenation of lookups.' },
    { name: 'Set removes repeats', text: 'Adding each encoded word to a set keeps one copy of each distinct code.' },
    { name: 'Same input, same key', text: 'Equal code strings are identical results, so the set size is the answer.' },
  ],
};
