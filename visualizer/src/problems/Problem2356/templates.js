// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a grouped count of distinct subjects per teacher.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1141, title: 'User Activity for the Past 30 Days I', relation: 'similar_to', pattern: 'grouping by a key and counting distinct values' },
  { number: 620, title: 'Not Boring Movies', relation: 'similar_to', pattern: 'a filter before the grouped result' },
  { number: 1075, title: 'Project Employees I', relation: 'similar_to', pattern: 'a grouped average per project' },
];

export const template = {
  category: 'SQL',
  pattern: 'Distinct counts per group',
  templateName: 'sql-distinct-counts',
  title: 'Number of unique subjects taught by each teacher',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Count of rows', text: 'Count all rows instead of distinct values.' },
    { name: 'Filter groups', text: 'Keep only groups above a size.' },
    { name: 'Ordering', text: 'Sort the output by the count.' },
  ],
  patterns: [
    { name: 'Distinct per teacher', text: 'Each teacher gets the number of different subjects.' },
    { name: 'Group by teacher', text: 'Rows are grouped by teacher id before counting.' },
    { name: 'Duplicates do not count twice', text: 'Repeated rows for the same subject count once.' },
  ],
};
