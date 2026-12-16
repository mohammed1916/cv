// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Monthly totals then consecutive months.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Monthly totals then consecutive months',
  templateName: 'problem1843-main',
  title: 'Suspicious Bank Accounts',
  similarProblems: [
    { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'compare a row with its neighbours' },
    { number: 601, title: 'Human Traffic of Stadium', relation: 'similar_to', pattern: 'find runs of rows meeting a condition' },
    { number: 1204, title: 'Last Person to Fit in the Bus', relation: 'general_pattern', pattern: 'running sum ordered by a key' },
  ],
  code: python,
  commonChanges: [
    { name: 'Three months', text: 'Compare three consecutive months with two joins or a window function.' },
    { name: 'Debit rule', text: 'Switch to debits when the limit applies to outgoing money.' },
    { name: 'Calendar', text: 'Convert months to a number so consecutive months are one apart, including across years.' },
  ],
  patterns: [
    { name: 'Total per month', text: 'Group by account and month first.' },
    { name: 'Limit test', text: 'Mark months where income is above the account limit.' },
    { name: 'Adjacent pair', text: 'Join the marked months with the next month for the same account.' },
  ],
};
