// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template keeps the first row of each group with a window ranking, then aggregates the kept rows.
import { sql } from './algorithm';

const SIMILAR = [
  { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'a ranking inside each group keeps only the rows that qualify' },
  { number: 570, title: 'Managers with at Least 5 Direct Reports', relation: 'similar_to', pattern: 'group the rows, count them per key, and keep the groups over a threshold' },
];

export const template = {
  category: 'SQL Window Functions',
  pattern: 'Earliest row per group, then a ratio',
  templateName: 'first-row-per-group',
  title: 'Filter the first row per group',
  similarProblems: SIMILAR,
  code: sql,
  commonChanges: [
    { name: 'Last row per group', text: 'Order by the date descending, or use the last value instead of the first.' },
    { name: 'Different measure', text: 'Replace the flag with another condition on the kept rows; the grouping stays the same.' },
    { name: 'Return value', text: 'Return the count of kept rows, or a rate over all groups.' },
  ],
  patterns: [
    { name: 'Rank inside the group', text: 'A ranking restarted for each customer gives a clean first row without a self-join.' },
    { name: 'Filter after ranking', text: 'The rank is computed first, and the filter keeps only rank one.' },
    { name: 'Ties need a rule', text: 'When two rows share the ranking key, a second key decides which row is first.' },
  ],
};
