// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Anti-join for missing partners.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Anti-join for missing partners',
  templateName: 'sellers-with-no-sales',
  title: 'Sellers With No Sales',
  similarProblems: [
    { number: 183, title: 'Customers Who Never Order', relation: 'similar_to', pattern: 'keep rows with no matching row in another table' },
    { number: 1581, title: 'Customer Who Visited but Did Not Make Any Transactions', relation: 'similar_to', pattern: 'anti-join with a left join and IS NULL' },
    { number: 584, title: 'Find Customer Referee', relation: 'general_pattern', pattern: 'filter that must treat NULL carefully' },
  ],
  code: python,
  commonChanges: [
    { name: 'Another year', text: 'Add a date filter inside the subquery.' },
    { name: 'NOT IN versus NOT EXISTS', text: 'Prefer NOT EXISTS when the subquery column can hold NULL.' },
    { name: 'Count instead', text: 'Count sellers rather than listing them.' },
  ],
  patterns: [
    { name: 'Absence test', text: 'A seller qualifies when no order row for that seller satisfies the condition.' },
    { name: 'NULL trap', text: 'NOT IN fails on NULL values, so NOT EXISTS is safer.' },
    { name: 'Sort the output', text: 'Order sellers by name for a stable result.' },
  ],
};
