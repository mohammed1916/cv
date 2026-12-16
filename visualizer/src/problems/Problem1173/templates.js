// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1174, title: 'Immediate Food Delivery II', relation: 'similar_to', pattern: 'conditional average' },
  { number: 1633, title: 'Percentage of Users Attended a Contest', relation: 'similar_to', pattern: 'conditional average' },
  { number: 620, title: 'Not Boring Movies', relation: 'similar_to', pattern: 'conditional average' },
];

export const template = {
  category: 'Database',
  pattern: 'Conditional average',
  templateName: 'sql-conditional-average',
  title: 'Immediate Food Delivery I',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Filter', text: 'Restrict to the first order per customer for the harder variant.' },
    { name: 'Rounding', text: 'Change the decimals.' },
  ],
  patterns: [
    { name: 'Boolean as number', text: 'AVG over a 0 or 1 flag gives a ratio.' },
    { name: 'Round in SQL', text: 'Use ROUND at the end.' },
  ],
};
