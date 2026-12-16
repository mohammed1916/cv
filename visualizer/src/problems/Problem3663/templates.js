// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Counting',
  pattern: 'Count digits',
  templateName: 'approach-count-digits',
  title: 'Find The Least Frequent Digit',
  similarProblems: [
    { number: 1394, title: 'Find Lucky Integer in an Array', relation: 'similar_to', pattern: 'count each value, then pick by a rule' },
    { number: 169, title: 'Majority Element', relation: 'similar_to', pattern: 'count occurrences and compare' },
    { number: 387, title: 'First Unique Character in a String', relation: 'similar_to', pattern: 'count then choose by frequency' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Tie rule', text: 'Prefer the larger digit on a tie by changing the final comparison.' },
    { name: 'Most frequent', text: 'Flip the comparison to pick the most common digit instead.' },
  ],
  patterns: [
    { name: 'Tally then choose', text: 'Count all digits first, then pick the lowest count among digits that appear.' },
    { name: 'Edge case', text: 'Digits that never appear must be skipped, not counted as zero.' },
  ],
};
