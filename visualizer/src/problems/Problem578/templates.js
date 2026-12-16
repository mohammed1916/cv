// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Group, rate, order, limit.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1211, title: 'Queries Quality and Percentage', relation: 'similar_to', pattern: 'computes a per-group rate from counts' },
  { number: 1633, title: 'Percentage of Users Attended a Contest', relation: 'similar_to', pattern: 'divides a group count by a total' },
  { number: 620, title: 'Not Boring Movies', relation: 'similar_to', pattern: 'filters and orders rows before returning the top' },
];

export const template = {
  category: 'SQL aggregation',
  pattern: 'Group, rate, order, limit',
  templateName: 'group-rate-top-one',
  title: 'Get Highest Answer Rate Question',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Return the rate', text: 'Return the rate value as well as the id.' },
    { name: 'Top k', text: 'Raise the limit to return several questions.' },
  ],
  patterns: [
    { name: 'Group first', text: 'Collect counts per key before dividing.' },
    { name: 'Order with ties', text: 'Add a second sort key so ties are decided the same way every time.' },
  ],
};
