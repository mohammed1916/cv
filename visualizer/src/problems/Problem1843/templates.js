// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Monthly totals then sliding months',
  templateName: 'problem1843-main',
  title: 'Suspicious Bank Accounts',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Aggregate credits per account and month, then check three consecutive months against the limit.' },
  ],
  patterns: [
    { name: 'Monthly totals then sliding months', text: 'Aggregate credits per account and month, then check three consecutive months against the limit.' },
  ],
};
