// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Longest run per ending letter.
import { python } from './algorithm';

const SIMILAR = [
  { number: 828, title: 'Count Unique Characters of All Substrings of a Given String', relation: 'similar_to', pattern: 'counts distinct substrings by what ends or starts at each letter' },
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'tracks a running window over letters' },
  { number: 647, title: 'Palindromic Substrings', relation: 'similar_to', pattern: 'counts substrings of one string with a per-position rule' },
];

export const template = {
  category: 'Dynamic programming',
  pattern: 'Longest run per ending letter',
  templateName: 'wraparound-best-run-per-letter',
  title: 'Unique Substrings in Wraparound String',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different loop', text: 'Change the successor rule, for example digits that wrap from 9 to 0.' },
    { name: 'Count per letter', text: 'Store the best run per symbol in a map when the alphabet is large.' },
  ],
  patterns: [
    { name: 'Best run per ending letter', text: 'Distinct substrings ending at a letter are decided by the longest valid run that ends there.' },
    { name: 'Running length', text: 'Extend the current run by one when the next letter follows, else reset it to one.' },
  ],
};
