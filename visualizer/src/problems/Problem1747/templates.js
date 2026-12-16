// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Self join on overlapping sessions.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Self join on overlapping sessions',
  templateName: 'leetflex-banned-accounts',
  title: 'Leetflex Banned Accounts',
  similarProblems: [
    { number: 197, title: 'Rising Temperature', relation: 'similar_to', pattern: 'self join pairing two rows of one table' },
    { number: 181, title: 'Employees Earning More Than Their Managers', relation: 'similar_to', pattern: 'self join comparing two roles' },
    { number: 180, title: 'Consecutive Numbers', relation: 'general_pattern', pattern: 'compare nearby rows of one table' },
  ],
  code: python,
  commonChanges: [
    { name: 'Same IP allowed', text: 'Change the IP condition to allow or forbid the same address.' },
    { name: 'Strict overlap', text: 'Use strict inequality if touching ends do not count as overlap.' },
    { name: 'Distinct accounts', text: 'Add DISTINCT because one account can overlap several times.' },
  ],
  patterns: [
    { name: 'Pair the sessions', text: 'Join the table to itself on the same account.' },
    { name: 'Overlap test', text: 'Two sessions overlap when each starts no later than the other ends.' },
    { name: 'Different IP', text: 'The IP must differ, so one account is on two devices.' },
  ],
};
