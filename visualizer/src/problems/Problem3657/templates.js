// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Database',
  pattern: 'Window filter then group count',
  templateName: "find-loyal-customers",
  title: "Find Loyal Customers",
  similarProblems: [
    { number: 1141, title: 'User Activity for the Past 30 Days I', relation: 'similar_to', pattern: 'filter rows to a date window, then group' },
    { number: 182, title: 'Duplicate Emails', relation: 'similar_to', pattern: 'group rows and keep groups past a count' },
    { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'group by a key and filter by a count threshold' },
  ],
  code: python,
  commonChanges: [
    { name: 'Window length', text: 'Change the 10-day window or the minimum count by editing the two constants in the filter.' },
    { name: 'Extra condition', text: 'Add a second rule, such as total spend, with another aggregate in the same group step.' },
  ],
  patterns: [
    { name: 'Filter then count', text: 'Restrict purchases to the date window first, then count per customer.' },
    { name: 'Edge case', text: 'Customers with no purchase in the window never appear, which is correct because zero is below the minimum.' },
  ],
};
