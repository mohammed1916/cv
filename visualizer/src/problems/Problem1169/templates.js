// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 929, title: 'Unique Email Addresses', relation: 'similar_to', pattern: 'group by key and compare' },
  { number: 609, title: 'Find Duplicate File in System', relation: 'similar_to', pattern: 'group by key and compare' },
  { number: 1396, title: 'Design Underground System', relation: 'similar_to', pattern: 'group by key and compare' },
];

export const template = {
  category: 'Hash Table',
  pattern: 'Group by key and compare',
  templateName: 'group-and-compare',
  title: 'Invalid Transactions',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Time window', text: 'Change the 60 minute window.' },
    { name: 'Amount rule', text: 'Change the amount limit.' },
  ],
  patterns: [
    { name: 'Group by name', text: 'Compare only records of the same person.' },
    { name: 'Inclusive window', text: 'Use abs(time difference) <= 60.' },
  ],
};
