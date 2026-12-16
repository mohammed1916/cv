// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Hash Table',
  pattern: 'Letter-gap signatures',
  templateName: 'problem3805-main',
  title: 'Count Caesar Cipher Pairs',
  similarProblems: [
    { number: 249, title: 'Group Shifted Strings', relation: 'similar_to', pattern: 'group strings by their pattern of gaps between letters' },
    { number: 49, title: 'Group Anagrams', relation: 'similar_to', pattern: 'use a canonical key to group words' },
  ],
  code: python,
  commonChanges: [
    { name: 'One-way shift', text: 'If the shift only goes forward without wrapping, drop the modulo.' },
    { name: 'Different length', text: 'Include the length in the key so words of different lengths never match.' },
  ],
  patterns: [
    { name: 'Normalise the word', text: 'Shift every letter so the first becomes a, giving one key for every shifted version.' },
    { name: 'Edge case', text: 'Count pairs as C(m,2) for each group of size m.' },
  ],
};
