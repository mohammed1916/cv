// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a per-letter maximum over the required words, tested against each candidate word.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1160, title: 'Find Words That Can Be Formed by Characters', relation: 'similar_to', pattern: 'a letter count compared with a limit' },
  { number: 890, title: 'Find and Replace Pattern', relation: 'similar_to', pattern: 'a mapping check per word' },
  { number: 49, title: 'Group Anagrams', relation: 'similar_to', pattern: 'letter counts used as a key' },
];

export const template = {
  category: 'String',
  pattern: 'Letter count dominance',
  templateName: 'letter-count-dominance',
  title: 'Word subsets',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Max count per letter', text: 'Keep the largest count of each letter across the second list.' },
    { name: 'Subset test', text: 'A word is a subset when its counts are at most the combined counts.' },
    { name: 'Other alphabets', text: 'Change the count array size for the character set.' },
  ],
  patterns: [
    { name: 'Combine the requirements', text: 'Keep the maximum count per letter over the words that must be inside.' },
    { name: 'Compare counts', text: 'A word qualifies when every letter count is at least the requirement.' },
    { name: 'Count once per word', text: 'Each word is counted once, then tested.' },
  ],
};
