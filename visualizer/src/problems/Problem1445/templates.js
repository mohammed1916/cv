// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Pivot sales by date, then subtract.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Pivot sales by date, then subtract',
  templateName: 'apples-oranges',
  title: 'Apples & Oranges',
  similarProblems: [
    { number: 1393, title: 'Capital Gain/Loss', relation: 'similar_to', pattern: 'add or subtract a column depending on a label, per group' },
    { number: 1179, title: 'Reformat Department Table', relation: 'general_pattern', pattern: 'one conditional aggregate per category' },
  ],
  code: python,
  commonChanges: [
    { name: 'Other item pair', text: 'Replace the two fruit names with any two labels; the subtraction stays the same.' },
    { name: 'Absolute gap', text: 'Wrap the difference in ABS if only the size of the gap matters.' },
    { name: 'Missing days', text: 'If a date has only one fruit, the conditional sums already give zero for the other.' },
  ],
  patterns: [
    { name: 'Conditional sum', text: 'SUM(CASE WHEN ...) lets one pass total each fruit per date.' },
    { name: 'Group by date, order by date', text: 'The grouping key is also the sort key, so the output order is fixed.' },
  ],
};
