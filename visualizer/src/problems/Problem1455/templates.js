// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template checks each word in order, and stops at the first word whose start matches the prefix.
import { python } from './algorithm';

const SIMILAR = [
  { number: 14, title: 'Longest Common Prefix', relation: 'similar_to', pattern: 'compares the start of each string with a prefix' },
  { number: 208, title: 'Implement Trie (Prefix Tree)', relation: 'similar_to', pattern: 'answers prefix questions for a set of words' },
  { number: 648, title: 'Replace Words', relation: 'similar_to', pattern: 'checks whether a word starts with a root' },
];

export const template = {
  category: 'Strings',
  pattern: 'Word-by-word prefix test',
  templateName: 'first-word-with-prefix',
  title: 'Check if a word occurs as a prefix of any word in a sentence',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Last match', text: 'Scan from the end to find the last matching word instead.' },
    { name: 'Many queries', text: 'Build a trie once when many prefixes are checked.' },
    { name: 'Whole word', text: 'Require the match to end at a word boundary by comparing the full word.' },
  ],
  patterns: [
    { name: 'First hit wins', text: 'The first word that starts with the prefix gives the answer, so the scan stops there.' },
    { name: 'Compare the prefix length', text: 'A word shorter than the prefix cannot match.' },
    { name: 'One pass', text: 'Each word is checked once.' },
  ],
};
