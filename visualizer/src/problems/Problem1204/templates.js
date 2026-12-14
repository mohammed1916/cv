// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a running total in SQL: order the rows, add up weights in order, and report the last row that stays within the limit.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1321, title: 'Restaurant Growth', relation: 'similar_to', pattern: 'a moving sum over ordered days' },
  { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'ordered ranking inside groups' },
  { number: 511, title: 'Game Play Analysis I', relation: 'similar_to', pattern: 'a per-group earliest or latest row' },
];

export const template = {
  category: 'Database',
  pattern: 'Running total then last under limit',
  templateName: 'sql-running-total',
  title: 'Last person to fit in the bus',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Window sum', text: 'Use SUM OVER with an ordering on turn, which gives the cumulative weight on each row.' },
    { name: 'Procedural loop', text: 'Walk the sorted rows and stop at the first row that would exceed the limit.' },
    { name: 'Ties', text: 'Break ties on the turn number so the order is fixed.' },
  ],
  patterns: [
    { name: 'Order defines the total', text: 'The cumulative weight depends on boarding order, so the sort is part of the logic.' },
    { name: 'Last within limit', text: 'The answer is the final row whose running total does not exceed the limit.' },
    { name: 'Cumulative first', text: 'Compute the running total before filtering, then filter by it.' },
  ],
};
