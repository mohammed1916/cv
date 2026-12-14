// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a palindrome table over substrings, then a prefix DP that takes the fewest cuts from the table.
import { python } from './algorithm';

const SIMILAR = [
  { number: 131, title: 'Palindrome Partitioning', relation: 'similar_to', pattern: 'the same palindrome test on each substring, but the pieces themselves are listed' },
  { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'expands around each centre, or reads the palindrome table, to find the best substring' },
  { number: 647, title: 'Palindromic Substrings', relation: 'variation_of', pattern: 'counts the palindromes that the same centre expansion finds' },
];

export const template = {
  category: 'Dynamic programming on strings',
  pattern: 'Palindrome table with cut DP',
  templateName: 'palindrome-cut-dp',
  title: 'Palindrome partitioning II',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Count partitions', text: 'Replace the minimum with a sum over the splits that use palindromes; the table stays the same.' },
    { name: 'Lexicographic output', text: 'Store the chosen split for each prefix so the pieces can be rebuilt.' },
    { name: 'Expand around centres', text: 'Use centre expansion to fill the palindrome table in place of checking every pair.' },
  ],
  patterns: [
    { name: 'Table first', text: 'Know every substring palindrome before choosing cuts, so each cut choice is a table lookup.' },
    { name: 'Prefix minimum', text: 'For each end position, take one cut plus the best value for a shorter prefix, or zero when the prefix is a palindrome.' },
    { name: 'Quadratic work', text: 'Each pair of positions is checked once, which is why the work is quadratic in the length.' },
  ],
};
