// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a two-level grouped count: count transactions per visit, then count visits per count.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1107, title: 'New Users Daily Count', relation: 'similar_to', pattern: 'a grouped count per day' },
  { number: 1251, title: 'Average Selling Price', relation: 'similar_to', pattern: 'a join and grouped average' },
  { number: 1141, title: 'User Activity for the Past 30 Days I', relation: 'similar_to', pattern: 'grouping by a key and counting distinct values' },
];

export const template = {
  category: 'SQL',
  pattern: 'Grouped counts per visit',
  templateName: 'sql-visit-counts',
  title: 'Number of transactions per visit',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Count per amount', text: 'Group by transaction amount instead of count.' },
    { name: 'Missing counts', text: 'Include visits with zero transactions.' },
    { name: 'Filter by date', text: 'Add a date range filter before grouping.' },
  ],
  patterns: [
    { name: 'Group by visit', text: 'Each visit gives one row per transaction count.' },
    { name: 'Count of counts', text: 'The result counts how many visits had each transaction count.' },
    { name: 'Zero rows matter', text: 'Visits with no transactions need a left join.' },
  ],
};
