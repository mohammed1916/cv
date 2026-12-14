// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an interval table over substrings, filled from short intervals to long ones.
import { python } from './algorithm';

const SIMILAR = [
  { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'palindromes built from the inside outward' },
  { number: 1143, title: 'Longest Common Subsequence', relation: 'similar_to', pattern: 'a two-dimensional table over pairs of positions' },
  { number: 647, title: 'Palindromic Substrings', relation: 'similar_to', pattern: 'the same inside-out table, counting palindromes' },
];

export const template = {
  category: 'Dynamic programming',
  pattern: 'Interval table on a string',
  templateName: 'interval-palindrome-table',
  title: 'Longest palindromic subsequence',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Substring instead', text: 'Require the palindrome to be contiguous; the table then needs a different transition.' },
    { name: 'Print the sequence', text: 'Trace back through the table to list the characters.' },
    { name: 'Compare with reverse', text: 'Compute the LCS of the string and its reverse, which gives the same answer.' },
  ],
  patterns: [
    { name: 'Equal ends add two', text: 'When the outer characters match, the answer is the inside plus two.' },
    { name: 'Otherwise take the better side', text: 'Otherwise drop one end and keep the better result.' },
    { name: 'Length one is the base', text: 'A single character is a palindrome of length one.' },
  ],
};
