// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1204, title: 'Last Person to Fit in the Bus', relation: 'similar_to', pattern: 'conditional aggregation' },
  { number: 1633, title: 'Percentage of Users Attended a Contest', relation: 'similar_to', pattern: 'conditional aggregation' },
  { number: 1205, title: 'Monthly Transactions II', relation: 'similar_to', pattern: 'conditional aggregation' },
];

export const template = {
  category: 'Database',
  pattern: 'Conditional aggregation',
  templateName: 'sql-conditional-aggregate',
  title: 'Monthly Transactions I',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Group keys', text: 'Add or change the grouping columns.' },
    { name: 'Condition', text: 'Change what counts as approved.' },
  ],
  patterns: [
    { name: 'SUM CASE', text: 'Add a column only for rows that match.' },
    { name: 'Month key', text: 'Truncate the date to year and month.' },
  ],
};
