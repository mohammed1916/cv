// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Self-join over a month range.
import { python } from './algorithm';

const SIMILAR = [
  { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'compares a row with its neighbours in order' },
  { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'ranks salaries inside each group' },
  { number: 603, title: 'Consecutive Available Seats', relation: 'similar_to', pattern: 'looks at adjacent rows' },
];

export const template = {
  category: 'SQL window',
  pattern: 'Self-join over a month range',
  templateName: 'rolling-sum-per-employee',
  title: 'Find Cumulative Salary of an Employee',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Window length', text: 'Change the number of months included in the running sum.' },
    { name: 'Window function', text: 'Use a window function over each employee ordered by month.' },
  ],
  patterns: [
    { name: 'Partition by key', text: 'Treat each employee as a separate list of months.' },
    { name: 'Range not rows', text: 'Use calendar months for the range, because rows can be missing.' },
  ],
};
