// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Two-pointer check',
  templateName: 'problem3503-main',
  title: 'Longest Palindrome After Substring Concatenation I',
  similarProblems: [
    { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'check substrings for symmetry' },
    { number: 3504, title: 'Longest Palindrome After Substring Concatenation II', relation: 'similar_to', pattern: 'same idea with a faster DP' },
  ],
  code: python,
  commonChanges: [
    { name: 'Faster check', text: 'Use a table of palindromic substrings so each test is O(1).' },
    { name: 'Either order', text: 'Also try a piece of t followed by a piece of s.' },
    { name: 'Single string', text: 'With one string, expand around each centre.' },
  ],
  patterns: [
    { name: 'Two-pointer check', text: 'Test each candidate palindrome with two pointers over the joined pieces, without building the string.' },
  ],
};
