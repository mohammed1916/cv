// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Prefix lookup per word.
import { python } from './algorithm';

const SIMILAR = [
  { number: 208, title: 'Implement Trie (Prefix Tree)', relation: 'similar_to', pattern: 'stores words for prefix lookup' },
  { number: 211, title: 'Design Add and Search Words Data Structure', relation: 'similar_to', pattern: 'searches a prefix structure word by word' },
  { number: 1268, title: 'Search Suggestions System', relation: 'similar_to', pattern: 'looks up matches for typed prefixes' },
];

export const template = {
  category: 'Trie',
  pattern: 'Prefix lookup per word',
  templateName: 'shortest-prefix-lookup',
  title: 'Replace Words',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Longest root', text: 'Use the longest matching root instead of the shortest.' },
    { name: 'Set of roots', text: 'Test each prefix against a set instead of a trie.' },
  ],
  patterns: [
    { name: 'Shortest first', text: 'Stop at the first root found while extending the prefix.' },
    { name: 'Keep the word', text: 'If no prefix is a root, keep the original word.' },
  ],
};
