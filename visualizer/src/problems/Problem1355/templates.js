// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts each key in one pass, then compares every key with the largest and smallest counts.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1365, title: 'How Many Numbers Are Smaller Than the Current Number', relation: 'similar_to', pattern: 'counts values once, then compares each with the counts' },
  { number: 1207, title: 'Unique Number of Occurrences', relation: 'similar_to', pattern: 'counts each value and compares the counts' },
  { number: 347, title: 'Top K Frequent Elements', relation: 'similar_to', pattern: 'counts items and ranks them by count' },
];

export const template = {
  category: 'Hashing and grouping',
  pattern: 'Count then compare to the extremes',
  templateName: 'count-then-extremes',
  title: 'People whose friend count is the most or least',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Only the maximum', text: 'Keep only the people with the largest count by dropping the minimum check.' },
    { name: 'Other key', text: 'Count a different field; the comparison is unchanged.' },
    { name: 'Sorted output', text: 'Sort the result by id after collecting it.' },
  ],
  patterns: [
    { name: 'Count first', text: 'Each person is counted once, so comparisons use finished totals.' },
    { name: 'Two extremes', text: 'The answer is every key that matches either extreme value.' },
    { name: 'Linear work', text: 'One counting pass and one comparison pass are enough.' },
  ],
};
