// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 31, title: 'Next Permutation', relation: 'similar_to', pattern: 'raise the last position that can be raised, then fill the rest smallest' },
  { number: 1415, title: 'The k-th Lexicographical String of All Happy Strings of Length n', relation: 'general_pattern', pattern: 'build strings in lexicographic order' },
];

export const template = {
  category: 'String',
  pattern: 'Greedy from the right',
  templateName: 'problem2663-main',
  title: 'Lexicographically Smallest Beautiful String',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other alphabet', text: 'A smaller alphabet changes the safe letters to try.' },
    { name: 'Other ban', text: 'A different ban than palindromes changes the local check.' },
  ],
  patterns: [
    { name: 'Raise from the right', text: 'Find the last position that can be raised without a palindrome.' },
    { name: 'Fill smallest', text: 'Fill the rest with the smallest letters that stay safe.' },
  ],
};
