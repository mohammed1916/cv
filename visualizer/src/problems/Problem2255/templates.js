// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template checks each word in turn, counting the words that are a prefix of the string.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1455, title: 'Check If a Word Occurs As a Prefix of Any Word in a Sentence', relation: 'similar_to', pattern: 'checks whether a word starts with a given prefix' },
  { number: 14, title: 'Longest Common Prefix', relation: 'similar_to', pattern: 'compares the start of strings' },
  { number: 208, title: 'Implement Trie (Prefix Tree)', relation: 'similar_to', pattern: 'answers prefix questions for words' },
];

export const template = {
  category: 'Strings',
  pattern: 'Check each word as a prefix',
  templateName: 'word-is-prefix-count',
  title: 'Count prefix words of a string',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Suffix', text: 'Check the end of the string instead.' },
    { name: 'Longest', text: 'Keep the longest prefix word.' },
    { name: 'Many strings', text: 'Build a trie once for many strings.' },
  ],
  patterns: [
    { name: 'Compare the start', text: 'A word is a prefix when the string starts with it.' },
    { name: 'Count each word', text: 'Each word adds one when it matches.' },
    { name: 'Linear work', text: 'Each word is checked once.' },
  ],
};
