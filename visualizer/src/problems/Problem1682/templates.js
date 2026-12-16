// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Memoised interval DP with a last-letter state.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Memoised interval DP with a last-letter state',
  templateName: 'approach-memoised-interval-dp',
  title: 'Longest Palindromic Subsequence II',
  similarProblems: [
    { number: 516, title: 'Longest Palindromic Subsequence', relation: 'variation_of', pattern: 'interval DP on matching ends' },
    { number: 1143, title: 'Longest Common Subsequence', relation: 'general_pattern', pattern: 'table over two prefixes' },
    { number: 5, title: 'Longest Palindromic Substring', relation: 'general_pattern', pattern: 'expand pairs from the centre' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Drop the layer rule', text: 'Without the different-letter rule, the problem is the plain palindromic subsequence.' },
    { name: 'Even length only', text: 'Return only even lengths, which this rule already forces.' },
    { name: 'Bottom-up version', text: 'Replace memoisation with a table and a loop by interval width.' },
  ],
  patterns: [
    { name: 'Outer pair first', text: 'Match the two ends, then solve the inside.' },
    { name: 'Remember the last letter', text: 'The next pair must use a different letter from the current layer.' },
    { name: 'Skip an end', text: 'If the ends differ, skip one end and take the better result.' },
  ],
};
