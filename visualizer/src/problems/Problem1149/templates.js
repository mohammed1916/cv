// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1084, title: 'Sales Analysis III', relation: 'similar_to', pattern: 'group, having and distinct' },
  { number: 182, title: 'Duplicate Emails', relation: 'similar_to', pattern: 'group, having and distinct' },
  { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'group, having and distinct' },
];

export const template = {
  category: 'Database',
  pattern: 'Group, having and distinct',
  templateName: 'sql-group-having-distinct',
  title: 'Article Views II',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Threshold', text: 'Change the count in HAVING.' },
    { name: 'Grouping key', text: 'Group by a different pair of columns.' },
  ],
  patterns: [
    { name: 'HAVING on aggregates', text: 'Filter groups after counting.' },
    { name: 'Distinct count', text: 'Count unique articles, not rows.' },
  ],
};
