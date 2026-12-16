// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Prefix Sums',
  pattern: 'Plus or minus one balance',
  templateName: "count-subarrays-with-majority-element-ii",
  title: "Count Subarrays With Majority Element II",
  similarProblems: [
    { number: 525, title: 'Contiguous Array', relation: 'similar_to', pattern: 'map each item to plus or minus one and use prefix balances' },
    { number: 169, title: 'Majority Element', relation: 'similar_to', pattern: 'a value that appears more than half the time' },
    { number: 1124, title: 'Longest Well-Performing Interval', relation: 'similar_to', pattern: 'plus or minus one with a positive balance' },
  ],
  code: python,
  commonChanges: [
    { name: 'Count ties', text: 'If equal counts also qualify, count balances at least zero instead of strictly positive.' },
    { name: 'Faster counting', text: 'Use a Fenwick tree over balances to count smaller earlier prefixes in log time.' },
  ],
  patterns: [
    { name: 'Map to plus or minus one', text: 'Equal to the target is +1 and everything else is -1.' },
    { name: 'Edge case', text: 'The balance can be negative, so index balances with an offset.' },
  ],
};
