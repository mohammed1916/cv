// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Filter with null awareness.
import { python } from './algorithm';

const SIMILAR = [
  { number: 595, title: 'Big Countries', relation: 'similar_to', pattern: 'filters rows with a simple condition' },
  { number: 183, title: 'Customers Who Never Order', relation: 'similar_to', pattern: 'keeps rows that have no match elsewhere' },
  { number: 1757, title: 'Recyclable and Low Fat Products', relation: 'similar_to', pattern: 'keeps rows matching two conditions' },
];

export const template = {
  category: 'SQL filtering',
  pattern: 'Filter with null awareness',
  templateName: 'filter-with-null-check',
  title: 'Find Customer Referee',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other column', text: 'Test a different column or a set of values with the same null check.' },
    { name: 'Count rows', text: 'Return only how many rows pass.' },
  ],
  patterns: [
    { name: 'Null is not unequal', text: 'A comparison with an empty value is unknown, so test for empty on its own.' },
    { name: 'One pass', text: 'The filter needs a single scan of the rows.' },
  ],
};
