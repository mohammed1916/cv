// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 242, title: 'Valid Anagram', relation: 'similar_to', pattern: 'index map plus consecutive distance' },
  { number: 387, title: 'First Unique Character in a String', relation: 'similar_to', pattern: 'index map plus consecutive distance' },
];

export const template = {
  category: 'Hash Table',
  pattern: 'Index map plus consecutive distance',
  templateName: 'index-map-distance',
  title: 'Single-Row Keyboard',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Layout', text: 'Replace the one-row distance with row and column differences for a grid keyboard.' },
    { name: 'Start', text: 'Change the initial finger position.' },
  ],
  patterns: [
    { name: 'Lookup table', text: 'Build a letter to index map once.' },
    { name: 'Sum of absolute differences', text: 'Add abs(position difference) over adjacent pairs.' },
  ],
};
