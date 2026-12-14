// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Bitwise trie count',
  templateName: 'problem1803-main',
  title: 'Count Pairs With XOR in a Range',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Insert each value into a binary trie and count earlier values whose xor stays below the limit.' },
  ],
  patterns: [
    { name: 'Bitwise trie count', text: 'Insert each value into a binary trie and count earlier values whose xor stays below the limit.' },
  ],
};
