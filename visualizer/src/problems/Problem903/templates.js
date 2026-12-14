// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Backtracking',
  pattern: 'Interval DP with prefix sums',
  templateName: 'problem903-main',
  title: 'Valid Permutations for DI Sequence',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'dp[i][j] counts arrangements of the first i+1 values ending with rank j; prefix sums give each transition.' },
  ],
  patterns: [
    { name: 'Interval DP with prefix sums', text: 'dp[i][j] counts arrangements of the first i+1 values ending with rank j; prefix sums give each transition.' },
  ],
};
