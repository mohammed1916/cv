// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Two group counts then a filtered sum.
import { python } from './algorithm';

const SIMILAR = [
  { number: 182, title: 'Duplicate Emails', relation: 'similar_to', pattern: 'finds values that appear more than once' },
  { number: 181, title: 'Employees Earning More Than Their Managers', relation: 'similar_to', pattern: 'compares rows using a second look-up' },
  { number: 196, title: 'Delete Duplicate Emails', relation: 'similar_to', pattern: 'separates repeated values from unique ones' },
];

export const template = {
  category: 'SQL aggregation',
  pattern: 'Two group counts then a filtered sum',
  templateName: 'two-counts-filtered-sum',
  title: 'Investments in 2016',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Round the sum', text: 'Round the final sum to a fixed number of decimals.' },
    { name: 'Window counts', text: 'Use window counts per value instead of two separate groups.' },
  ],
  patterns: [
    { name: 'Count by key', text: 'One pass builds a count for each key used in a test.' },
    { name: 'Filter then sum', text: 'Apply both tests to each row and add only the rows that pass.' },
  ],
};
