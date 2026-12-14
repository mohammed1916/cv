// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an outside-in comparison of two strings, with a palindrome test on the middle part.
import { python } from './algorithm';

const SIMILAR = [
  { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'palindromes checked from the middle outward' },
  { number: 214, title: 'Shortest Palindrome', relation: 'similar_to', pattern: 'a palindrome check on a prefix' },
  { number: 647, title: 'Palindromic Substrings', relation: 'similar_to', pattern: 'palindromes counted over positions' },
];

export const template = {
  category: 'String',
  pattern: 'Prefix and suffix matching',
  templateName: 'prefix-suffix-palindrome',
  title: 'Split two strings to make palindrome',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'One string only', text: 'Check palindromes that use one string.' },
    { name: 'Other cut', text: 'Allow a cut at a fixed place.' },
    { name: 'Count of cuts', text: 'Count the cuts that work.' },
  ],
  patterns: [
    { name: 'Match from both ends', text: 'The two strings are compared from the outside in.' },
    { name: 'Middle is checked', text: 'The remaining middle part of one string must be a palindrome.' },
    { name: 'Try both sides', text: 'The check is run once for each string as the middle part.' },
  ],
};
