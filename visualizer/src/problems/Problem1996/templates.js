// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sort with a tie rule, followed by a scan that keeps the largest defense seen so far.
import { python } from './algorithm';

const SIMILAR = [
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'sorting by a key and scanning in order' },
  { number: 452, title: 'Minimum Number of Arrows to Burst Balloons', relation: 'similar_to', pattern: 'sorted ranges with a running bound' },
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'similar_to', pattern: 'a scan that keeps the best value so far' },
];

export const template = {
  category: 'Sorting',
  pattern: 'Sort then scan with a running maximum',
  templateName: 'sort-scan-max',
  title: 'The number of weak characters in the game',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Tie order', text: 'Sort ties in the other order when the question changes the rule.' },
    { name: 'Count per key', text: 'Count the weak items per attack value.' },
    { name: 'Other rule', text: 'Change the comparison used for weak.' },
  ],
  patterns: [
    { name: 'Sort by attack descending', text: 'Equal attacks are ordered by defense ascending, so a stronger item is seen first.' },
    { name: 'Scan with the best defense', text: 'Each item is weak if some earlier item has more attack and more defense.' },
    { name: 'Keep the max', text: 'A running maximum of defense is enough.' },
  ],
};
