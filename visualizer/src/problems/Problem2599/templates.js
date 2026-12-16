// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 630, title: 'Course Schedule III', relation: 'similar_to', pattern: 'heap that undoes the worst earlier choice' },
  { number: 871, title: 'Minimum Number of Refueling Stops', relation: 'similar_to', pattern: 'heap of past options used when the balance falls short' },
];

export const template = {
  category: "Array",
  pattern: "Array + Greedy",
  templateName: "make-the-prefix-sum-non-negative",
  title: "Make the Prefix Sum Non-negative",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different target', text: 'A different start sum only changes the starting running value.' },
    { name: 'Return the moved values', text: 'Collect the moved items instead of counting them if they are asked for.' },
  ],
  patterns: [
    { name: 'Running sum', text: 'Add each value in order and track the running sum.' },
    { name: 'Heap rollback', text: 'When the sum drops below zero, move the most negative value read so far to the end.' },
  ],
};
