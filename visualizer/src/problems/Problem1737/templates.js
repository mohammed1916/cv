// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Letter counts around a boundary.
import { python } from './algorithm';

export const template = {
  category: 'Counting',
  pattern: 'Letter counts around a boundary',
  templateName: 'change-minimum-characters-to-satisfy-one-of-three-conditions',
  title: 'Change Minimum Characters to Satisfy One of Three Conditions',
  similarProblems: [
    { number: 1347, title: 'Minimum Number of Steps to Make Two Strings Anagram', relation: 'general_pattern', pattern: 'count letter differences' },
    { number: 2186, title: 'Minimum Number of Steps to Make Two Strings Anagram II', relation: 'general_pattern', pattern: 'frequency tables of two strings' },
    { number: 1328, title: 'Break a Palindrome', relation: 'general_pattern', pattern: 'character level choices on a string' },
  ],
  code: python,
  commonChanges: [
    { name: 'Three conditions', text: 'Run three counts and take the smallest result.' },
    { name: 'Boundary letters', text: 'Try each boundary letter and count the letters on the wrong side.' },
    { name: 'Both strings', text: 'Count the sides for both strings with prefix sums.' },
  ],
  patterns: [
    { name: 'Frequency array', text: 'Count each letter of both strings once.' },
    { name: 'Prefix sums over letters', text: 'Prefix sums let the cost for any boundary be found in constant time.' },
    { name: 'Same-letter case', text: 'Make both strings equal to one letter by changing everything else.' },
  ],
};
