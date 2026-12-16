// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Run restarts on a break.
import { python } from './algorithm';

const SIMILAR = [
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'similar_to', pattern: 'increasing chains in a list' },
  { number: 128, title: 'Longest Consecutive Sequence', relation: 'similar_to', pattern: 'longest chain with an adjacency rule' },
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'a one-pass scan that restarts when a rule breaks' },
];

export const template = {
  category: 'Sliding window',
  pattern: 'Run restarts on a break',
  templateName: 'run-restart-on-break',
  title: 'Longest Continuous Increasing Subsequence',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Non-decreasing', text: 'Allow equal values by using a non-strict comparison.' },
    { name: 'Return the run', text: 'Keep the start index and return the run itself.' },
  ],
  patterns: [
    { name: 'One pass', text: 'One scan with a running length is enough.' },
    { name: 'Reset to one', text: 'A break starts a new run of length one.' },
  ],
};
