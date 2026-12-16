// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Table of best counts per press.
import { python } from './algorithm';

const SIMILAR = [
  { number: 650, title: '2 Keys Keyboard', relation: 'similar_to', pattern: 'a keyboard count with copy and paste' },
  { number: 70, title: 'Climbing Stairs', relation: 'similar_to', pattern: 'fills a one-dimensional table from earlier cells' },
  { number: 343, title: 'Integer Break', relation: 'similar_to', pattern: 'splits a number to get the best product' },
];

export const template = {
  category: 'DP',
  pattern: 'Table of best counts per press',
  templateName: 'best-count-table',
  title: '4 Keys Keyboard',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other key costs', text: 'Change how many presses a copy step costs.' },
    { name: 'Closed form', text: 'For large n, repeat the best multiplier instead of using a table.' },
  ],
  patterns: [
    { name: 'Press A', text: 'dp[i] can come from dp[i - 1] plus one.' },
    { name: 'Paste a block', text: 'dp[j] times the number of pastes after a copy step.' },
  ],
};
