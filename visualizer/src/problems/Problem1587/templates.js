// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Left join, then group and filter.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Left join, then group and filter',
  templateName: 'bank-account-summary-ii',
  title: 'Bank Account Summary II',
  similarProblems: [
    { number: 1677, title: 'Product\'s Worth Over Invoices', relation: 'similar_to', pattern: 'join and sum per key, keeping keys with no rows' },
    { number: 1581, title: 'Customer Who Visited but Did Not Make Any Transactions', relation: 'general_pattern', pattern: 'keep rows without a partner' },
    { number: 1407, title: 'Top Travellers', relation: 'general_pattern', pattern: 'left join, sum per key, then order' },
  ],
  code: python,
  commonChanges: [
    { name: 'Threshold', text: 'Change the balance cutoff in HAVING.' },
    { name: 'Keep zero users', text: 'Use a left join and COALESCE to keep users with no activity.' },
    { name: 'Order', text: 'Add an order on the summed value for a ranked list.' },
  ],
  patterns: [
    { name: 'Group before filtering', text: 'The balance exists only after the sum, so the filter belongs in HAVING.' },
    { name: 'Join on the key', text: 'The user id links the user table with transactions.' },
    { name: 'Sum per user', text: 'One output row per user needs one group per user id.' },
  ],
};
