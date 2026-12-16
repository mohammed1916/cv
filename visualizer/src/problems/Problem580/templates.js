// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Group by key and count.
import { python } from './algorithm';

const SIMILAR = [
  { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'counts rows per group and filters the counts' },
  { number: 182, title: 'Duplicate Emails', relation: 'similar_to', pattern: 'groups on one column and keeps groups above a count' },
  { number: 586, title: 'Customer Placing the Largest Number of Orders', relation: 'similar_to', pattern: 'counts rows per key and takes the largest' },
];

export const template = {
  category: 'SQL aggregation',
  pattern: 'Group by key and count',
  templateName: 'group-by-count',
  title: 'Count Student Number in Departments',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Keep empty groups', text: 'Start from the department list with a left join so empty departments show zero.' },
    { name: 'Order the result', text: 'Sort by the count descending, then by the key.' },
  ],
  patterns: [
    { name: 'Group then count', text: 'One pass puts each row in its group, a second reads the group sizes.' },
    { name: 'Left join for zeros', text: 'Missing groups need the parent table on the left.' },
  ],
};
