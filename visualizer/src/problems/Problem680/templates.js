// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Mismatch branch.
import { python } from './algorithm';

const SIMILAR = [
  { number: 125, title: 'Valid Palindrome', relation: 'variation_of', pattern: 'the same two pointer check without a deletion' },
  { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'compares characters from both ends' },
  { number: 647, title: 'Palindromic Substrings', relation: 'similar_to', pattern: 'checks palindromes in a string' },
];

export const template = {
  category: 'Two pointers',
  pattern: 'Mismatch branch',
  templateName: 'palindrome-one-skip',
  title: 'Valid Palindrome II',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'More deletions', text: 'Allow k deletions with a recursive branch and memo.' },
    { name: 'Return the letter', text: 'Return which index to delete.' },
  ],
  patterns: [
    { name: 'Match inward', text: 'Equal ends move both pointers in.' },
    { name: 'Branch once', text: 'On a mismatch, try skipping either end and check the rest.' },
  ],
};
