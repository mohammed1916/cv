// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a grouped count where the largest group is found and every group that equals it is kept.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1075, title: 'Project Employees I', relation: 'variation_of', pattern: 'the average experience per project, without the most-experienced rule' },
  { number: 620, title: 'Not Boring Movies', relation: 'similar_to', pattern: 'a filter applied before the grouped result' },
  { number: 1141, title: 'User Activity for the Past 30 Days I', relation: 'similar_to', pattern: 'grouping by a key and counting distinct values' },
];

export const template = {
  category: 'SQL',
  pattern: 'Grouped counts with a filter',
  templateName: 'sql-grouped-filter',
  title: 'Project employees II',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Top k', text: 'Return the top k projects instead of only the largest.' },
    { name: 'Ties', text: 'Include all projects that tie for the largest count.' },
    { name: 'Other aggregate', text: 'Change the count to a sum or an average.' },
  ],
  patterns: [
    { name: 'Group by project', text: 'Rows are grouped by project before the comparison.' },
    { name: 'Max inside the group', text: 'The grouped count is compared with the largest count across all projects.' },
    { name: 'Keep ties', text: 'A project that equals the largest total is kept.' },
  ],
};
