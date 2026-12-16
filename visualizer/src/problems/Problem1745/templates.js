// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Palindrome table and two cuts.
import { python } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Palindrome table and two cuts',
  templateName: 'palindrome-partitioning-iv',
  title: 'Palindrome Partitioning IV',
  similarProblems: [
    { number: 131, title: 'Palindrome Partitioning', relation: 'similar_to', pattern: 'enumerate palindrome splits with a table' },
    { number: 132, title: 'Palindrome Partitioning II', relation: 'similar_to', pattern: 'minimum cuts with a palindrome table' },
    { number: 1278, title: 'Palindrome Partitioning III', relation: 'similar_to', pattern: 'partition into palindromes with a limited cost' },
  ],
  code: python,
  commonChanges: [
    { name: 'More parts', text: 'Use DP over the number of parts if k is larger than three.' },
    { name: 'Changes allowed', text: 'Store the cost to make each substring a palindrome.' },
    { name: 'Faster check', text: 'Use expand-around-centre if memory is limited.' },
  ],
  patterns: [
    { name: 'Palindrome table', text: 'pal[i][j] is true when the substring from i to j is a palindrome.' },
    { name: 'Two cuts', text: 'Try each pair of cut points i and j.' },
    { name: 'Three parts need a table', text: 'All three parts must be palindromes, so three lookups settle each choice.' },
  ],
};
