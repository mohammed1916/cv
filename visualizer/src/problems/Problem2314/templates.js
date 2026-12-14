// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template ranks rows inside each group with a window function, then keeps the first row of each group.
import { sql } from './algorithm';

const SIMILAR = [
  { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'a ranking inside each group keeps the rows at the top' },
  { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'rows are compared with their neighbours in a defined order' },
];

export const template = {
  category: 'SQL Window Functions',
  pattern: 'Rank inside each group, keep rank one',
  templateName: 'rank-first-per-group',
  title: 'Earliest extreme reading per city',
  similarProblems: SIMILAR,
  code: sql,
  commonChanges: [
    { name: 'Lowest instead of highest', text: 'Sort the value ascending in the ranking; the group and keep steps are the same.' },
    { name: 'Ties kept', text: 'Use a rank function that keeps every tied row instead of one.' },
    { name: 'Return value', text: 'Return the value along with the day, from the same ranked rows.' },
  ],
  patterns: [
    { name: 'Order inside the group', text: 'The ranking restarts for each city, so comparisons never cross groups.' },
    { name: 'Tie break by date', text: 'Equal degrees are ordered by the earlier day, which makes the answer unique.' },
    { name: 'Keep the first row', text: 'Filtering on rank one after ranking is the standard way to get one row per group.' },
  ],
};
