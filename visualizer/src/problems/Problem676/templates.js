// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a trie search that allows exactly one mismatched letter.
import { python } from './algorithm';

const SIMILAR = [
  { number: 208, title: 'Implement Trie (Prefix Tree)', relation: 'similar_to', pattern: 'a trie of stored words with node children' },
  { number: 211, title: 'Design Add and Search Words Data Structure', relation: 'similar_to', pattern: 'a trie search with wildcard branches' },
  { number: 720, title: 'Longest Word in Dictionary', relation: 'similar_to', pattern: 'a trie that answers word-by-word questions' },
];

export const template = {
  category: 'Trie',
  pattern: 'Trie with one edit allowed',
  templateName: 'trie-one-edit',
  title: 'Implement magic dictionary',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Count of edits', text: 'Allow up to k edits by carrying the edit count in the search.' },
    { name: 'Hash of patterns', text: 'Store every word with one letter replaced by a wildcard in a set.' },
    { name: 'Longer words', text: 'Store the same words in a trie and search each prefix with one spare edit.' },
  ],
  patterns: [
    { name: 'Replace one letter', text: 'A search with one free mismatch finds a word that differs by one letter.' },
    { name: 'Exact length match', text: 'Only words of the same length can match with a single replacement.' },
    { name: 'Prune early', text: 'A branch with no stored word below it stops the search.' },
  ],
};
