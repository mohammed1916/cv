// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1633, title: 'Percentage of Users Attended a Contest', relation: 'similar_to', pattern: 'group with two ratios' },
  { number: 1193, title: 'Monthly Transactions I', relation: 'similar_to', pattern: 'group with two ratios' },
  { number: 1173, title: 'Immediate Food Delivery I', relation: 'similar_to', pattern: 'group with two ratios' },
];

export const template = {
  category: 'Database',
  pattern: 'Group with two ratios',
  templateName: 'sql-group-two-ratios',
  title: 'Queries Quality and Percentage',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Metric', text: 'Change the formulas for the ratios.' },
    { name: 'Rounding', text: 'Round to two decimals.' },
  ],
  patterns: [
    { name: 'AVG of ratio', text: 'Compute rating over position per row, then average.' },
    { name: 'Conditional count', text: 'Poor rating is a flag, summed and divided.' },
  ],
};
