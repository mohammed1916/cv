// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 595, title: 'Big Countries', relation: 'similar_to', pattern: 'filter and distinct' },
  { number: 584, title: 'Find Customer Referee', relation: 'similar_to', pattern: 'filter and distinct' },
  { number: 619, title: 'Biggest Single Number', relation: 'similar_to', pattern: 'filter and distinct' },
];

export const template = {
  category: 'Database',
  pattern: 'Filter and distinct',
  templateName: 'sql-filter-distinct',
  title: 'Article Views I',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Condition', text: 'Swap the column comparison in WHERE to answer a related question.' },
    { name: 'Ordering', text: 'Add ORDER BY to match required output order.' },
  ],
  patterns: [
    { name: 'WHERE then DISTINCT', text: 'Filter first, then remove duplicates.' },
    { name: 'Self-referencing column test', text: 'Compare two columns of the same row.' },
  ],
};
