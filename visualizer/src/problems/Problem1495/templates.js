// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template filters rows by their conditions first, then joins only the rows that survive.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1581, title: 'Customer Who Visited but Did Not Make Any Transactions', relation: 'similar_to', pattern: 'filters one table, then joins the rows that match' },
  { number: 1068, title: 'Product Sales Analysis I', relation: 'similar_to', pattern: 'joins two tables on a key and reports matched rows' },
  { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'filters groups by a condition' },
];

export const template = {
  category: 'SQL filtering and joins',
  pattern: 'Filter, then join',
  templateName: 'filter-then-join',
  title: 'Kid-friendly movies streamed in June 2020',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other month', text: 'Change the date range; the filter and join are the same.' },
    { name: 'Other category', text: 'Change the rating or category test in the filter.' },
    { name: 'Distinct titles', text: 'Remove duplicates from the result.' },
  ],
  patterns: [
    { name: 'Filter early', text: 'Rows that fail a condition are removed before the join, which keeps the join small.' },
    { name: 'Join on the key', text: 'Titles are taken from the table whose key matches the filtered rows.' },
    { name: 'Set semantics', text: 'Each matched row contributes once.' },
  ],
};
