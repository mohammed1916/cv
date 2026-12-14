// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template totals each key per period, then compares every period with the one before it, using a window function.
import { sql } from './algorithm';

const SIMILAR = [
  { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'a row is compared with the previous row in a fixed order' },
  { number: 1126, title: 'Active Businesses', relation: 'similar_to', pattern: 'totals per group, compared with an average over the same group' },
];

export const template = {
  category: 'SQL Window Functions',
  pattern: 'Totals per period, compare with the previous period',
  templateName: 'period-total-lag-compare',
  title: 'Customers with rising yearly totals',
  similarProblems: SIMILAR,
  code: sql,
  commonChanges: [
    { name: 'Non-strict growth', text: 'Use greater-or-equal in the comparison.' },
    { name: 'Two periods back', text: 'Compare with the period two steps earlier by changing the lag offset.' },
    { name: 'Return value', text: 'Return the changes between periods instead of a yes or no.' },
  ],
  patterns: [
    { name: 'Totals first', text: 'Each period is summed before any comparison, so each comparison is between two numbers.' },
    { name: 'Missing period breaks the chain', text: 'If a year has no row, the previous-year lookup is empty and the customer does not qualify.' },
    { name: 'Lag is the previous row', text: 'The previous total is read from the same customer, ordered by the period.' },
  ],
};
