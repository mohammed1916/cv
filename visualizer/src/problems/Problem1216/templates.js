// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an interval table that finds the longest palindromic subsequence; the deletions are the rest of the string.
import { python } from './algorithm';

const SIMILAR = [
  { number: 680, title: 'Valid Palindrome II', relation: 'variation_of', pattern: 'a palindrome check that allows one deletion' },
  { number: 516, title: 'Longest Palindromic Subsequence', relation: 'similar_to', pattern: 'an inside-out interval table over a string' },
  { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'palindromes checked from the middle outward' },
];

export const template = {
  category: 'Dynamic programming',
  pattern: 'Interval table with deletions',
  templateName: 'palindrome-deletion-table',
  title: 'Valid palindrome III',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Allow zero deletions', text: 'Count the palindrome check with no deletions allowed.' },
    { name: 'Other limit', text: 'Change the number of allowed deletions.' },
    { name: 'Print the removed letters', text: 'Trace the table to find which letters to remove.' },
  ],
  patterns: [
    { name: 'Match or spend a deletion', text: 'When the ends differ, one end must be removed, which uses one deletion.' },
    { name: 'Interval fills outward', text: 'Short intervals are filled first, then longer ones.' },
    { name: 'Count needed deletions', text: 'The string length minus the longest palindromic subsequence is the deletion count.' },
  ],
};
