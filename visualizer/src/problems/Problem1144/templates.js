// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a two-pattern greedy: try lowering every odd or every even position by one, and count the decrements each pattern needs.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1827, title: 'Minimum Operations to Make the Array Increasing', relation: 'similar_to', pattern: 'a greedy raise to keep each value above the previous one' },
  { number: 135, title: 'Candy', relation: 'similar_to', pattern: 'two passes that respect neighbour constraints' },
  { number: 376, title: 'Wiggle Subsequence', relation: 'similar_to', pattern: 'alternating up and down steps' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Two alternating patterns',
  templateName: 'two-pattern-greedy',
  title: 'Decrease elements to make array zigzag',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Single pass', text: 'Compute both patterns in one scan, comparing each value with its neighbours.' },
    { name: 'Other target', text: 'Change the comparison to build a different alternation, such as a peak pattern.' },
    { name: 'Return the pattern', text: 'Return which pattern was cheaper and the positions it lowered.' },
  ],
  patterns: [
    { name: 'Two candidates', text: 'Only two positions can be the valleys, so checking both patterns covers every case.' },
    { name: 'Lower by one enough', text: 'Lowering a value by one is the smallest change that makes it smaller than a neighbour.' },
    { name: 'Minimum of two', text: 'The answer is the smaller of the two totals.' },
  ],
};
