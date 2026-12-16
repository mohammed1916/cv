// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 511, title: 'Game Play Analysis I', relation: 'similar_to', pattern: 'filter, group and count distinct' },
  { number: 550, title: 'Game Play Analysis IV', relation: 'similar_to', pattern: 'filter, group and count distinct' },
  { number: 1693, title: 'Daily Leads and Partners', relation: 'similar_to', pattern: 'filter, group and count distinct' },
];

export const template = {
  category: 'Database',
  pattern: 'Filter, group and count distinct',
  templateName: 'sql-window-group-count',
  title: 'User Activity for the Past 30 Days I',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Window', text: 'Change the window length or end date in the filter.' },
    { name: 'Metric', text: 'Count distinct sessions instead of distinct users.' },
  ],
  patterns: [
    { name: 'Date filter first', text: 'Reduce rows before grouping.' },
    { name: 'Distinct inside a group', text: 'COUNT(DISTINCT x) avoids double counting repeat rows.' },
  ],
};
