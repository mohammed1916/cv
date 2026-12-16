// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 175, title: 'Combine Two Tables', relation: 'similar_to', pattern: 'left join with a conditional count' },
  { number: 1068, title: 'Product Sales Analysis I', relation: 'similar_to', pattern: 'left join with a conditional count' },
  { number: 183, title: 'Customers Who Never Order', relation: 'similar_to', pattern: 'left join with a conditional count' },
];

export const template = {
  category: 'Database',
  pattern: 'Left join with a conditional count',
  templateName: 'sql-left-join-count',
  title: 'Market Analysis I',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Join type', text: 'Use a left join to keep rows with no match.' },
    { name: 'Filter placement', text: 'Put the date filter in ON, not WHERE, to avoid dropping empty users.' },
  ],
  patterns: [
    { name: 'Left join keeps all', text: 'Zero counts need the unmatched side.' },
    { name: 'Count a nullable column', text: 'COUNT(col) ignores NULL, giving zero.' },
  ],
};
