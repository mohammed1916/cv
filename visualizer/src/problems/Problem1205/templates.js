// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1193, title: 'Monthly Transactions I', relation: 'similar_to', pattern: 'union then aggregate' },
  { number: 1204, title: 'Last Person to Fit in the Bus', relation: 'similar_to', pattern: 'union then aggregate' },
  { number: 1633, title: 'Percentage of Users Attended a Contest', relation: 'similar_to', pattern: 'union then aggregate' },
];

export const template = {
  category: 'Database',
  pattern: 'Union then aggregate',
  templateName: 'sql-union-aggregate',
  title: 'Monthly Transactions II',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Keys', text: 'Use month and country as keys.' },
    { name: 'Join', text: 'Use union instead of an outer join.' },
  ],
  patterns: [
    { name: 'UNION ALL then group', text: 'Align both event types on the same columns.' },
    { name: 'Month alignment', text: 'Chargeback month differs from the transaction month.' },
  ],
};
