// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Hash set of prefixes',
  templateName: 'problem3043-main',
  title: 'Find the Length of the Longest Common Prefix',
  similarProblems: [
    { number: 14, title: 'Longest Common Prefix', relation: 'similar_to', pattern: 'common prefix of several strings' },
    { number: 208, title: 'Implement Trie (Prefix Tree)', relation: 'similar_to', pattern: 'store prefixes to test them quickly' },
  ],
  code: python,
  commonChanges: [
    { name: 'Strings instead of numbers', text: 'Treat numbers as strings and store every prefix in a trie.' },
    { name: 'Smallest match', text: 'Use the shortest common prefix instead of the longest.' },
  ],
  patterns: [
    { name: 'Store prefixes', text: 'Put every prefix of the first array in a set.' },
    { name: 'Longest first', text: 'Test each number of the second array from its longest prefix down; the first hit is the best.' },
  ],
};
