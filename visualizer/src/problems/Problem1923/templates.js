// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Binary search on length with rolling hash.
import { python } from './algorithm';

export const template = {
  category: 'Binary Search',
  pattern: 'Binary search on length with rolling hash',
  templateName: 'problem1923-main',
  title: 'Longest Common Subpath',
  similarProblems: [
    { number: 718, title: 'Maximum Length of Repeated Subarray', relation: 'similar_to', pattern: 'common subarrays of two arrays' },
    { number: 1044, title: 'Longest Duplicate Substring', relation: 'similar_to', pattern: 'binary search on length with a rolling hash' },
    { number: 1062, title: 'Longest Repeating Substring', relation: 'general_pattern', pattern: 'check a length with hashes' },
  ],
  code: python,
  commonChanges: [
    { name: 'Two paths', text: 'The check becomes a set intersection of two hash sets.' },
    { name: 'Collision', text: 'Use two moduli or verify matches directly.' },
    { name: 'Subsequence', text: 'The task becomes different if gaps are allowed.' },
  ],
  patterns: [
    { name: 'Monotone length', text: 'If a common subpath of length L exists, so does one of length L-1.' },
    { name: 'Intersect hash sets', text: 'Keep only hashes found in every path.' },
    { name: 'Verify a hit', text: 'Compare the real windows to rule out a collision.' },
  ],
};
