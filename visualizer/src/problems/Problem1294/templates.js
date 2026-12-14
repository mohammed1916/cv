// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template filters rows, aggregates one number per group, and then labels each group with a CASE rule.
import { sql } from './algorithm';

const SIMILAR = [
  { number: 620, title: 'Not Boring Movies', relation: 'similar_to', pattern: 'filter rows by a condition, then label or keep the rows that pass' },
  { number: 1873, title: 'Calculate Special Bonus', relation: 'similar_to', pattern: 'a CASE rule decides a value for each row, computed from its own fields' },
  { number: 1321, title: 'Restaurant Growth', relation: 'variation_of', pattern: 'rows are filtered by a date window and aggregated over a rolling range' },
];

export const template = {
  category: 'SQL Aggregation',
  pattern: 'Filter, average per group, label with CASE',
  templateName: 'filter-average-label',
  title: 'Label each group from its average',
  similarProblems: SIMILAR,
  code: sql,
  commonChanges: [
    { name: 'Different thresholds', text: 'Change the CASE bounds; the aggregation and the labels stay the same.' },
    { name: 'Different window', text: 'Change the date filter; the grouping does not change.' },
    { name: 'Return value', text: 'Return the average itself, not only the label.' },
  ],
  patterns: [
    { name: 'Filter before averaging', text: 'Rows outside the window must be removed before the average, or the wrong rows count.' },
    { name: 'Label after aggregating', text: 'The label depends on the group average, so the CASE rule runs after the aggregate.' },
    { name: 'Missing groups drop out', text: 'A group with no rows in the window is absent from the result, not zero.' },
  ],
};
