// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Next permutation of the left half.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Two Pointers',
  pattern: 'Next permutation of the left half',
  templateName: 'approach-next-permutation-of-the-left-half',
  title: 'Next Palindrome Using Same Digits',
  similarProblems: [
    { number: 31, title: 'Next Permutation', relation: 'variation_of', pattern: 'next arrangement of the same digits' },
    { number: 556, title: 'Next Greater Element III', relation: 'similar_to', pattern: 'next larger number with the same digits' },
    { number: 564, title: 'Find the Closest Palindrome', relation: 'general_pattern', pattern: 'build a palindrome from its left half' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Previous palindrome', text: 'Run the previous permutation instead.' },
    { name: 'Odd length', text: 'The middle digit stays fixed and is not part of the half.' },
    { name: 'No answer', text: 'Return an empty string if the half is already the largest.' },
  ],
  patterns: [
    { name: 'Half decides', text: 'The left half fixes the whole palindrome.' },
    { name: 'Next permutation', text: 'Find the pivot from the right, swap with the next larger digit, and reverse the rest.' },
    { name: 'Mirror back', text: 'Copy the half in reverse for the right side.' },
  ],
};
