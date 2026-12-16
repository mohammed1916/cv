// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Group by month with distinct counts.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Group by month with distinct counts',
  templateName: 'unique-orders-and-customers-per-month',
  title: 'Unique Orders and Customers Per Month',
  similarProblems: [
    { number: 1693, title: 'Daily Leads and Partners', relation: 'similar_to', pattern: 'group by a date key and count distinct values' },
    { number: 1141, title: 'User Activity for the Past 30 Days I', relation: 'general_pattern', pattern: 'distinct counts per date' },
  ],
  code: python,
  commonChanges: [
    { name: 'Other period', text: 'Group by day or year by changing the date format.' },
    { name: 'Add a filter', text: 'Keep only orders above an amount before grouping.' },
    { name: 'Month label', text: 'Use a year and month label so months in different years stay apart.' },
  ],
  patterns: [
    { name: 'Derive the key', text: 'Take the month out of the date first, then group on it.' },
    { name: 'Count distinct', text: 'Repeated orders must not be counted twice, so use DISTINCT in the count.' },
    { name: 'Sort the output', text: 'Order the months so the result is stable.' },
  ],
};
