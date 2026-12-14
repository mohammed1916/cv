// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a recursive split of the digits into two valid numbers, checked part by part.
import { python } from './algorithm';

const SIMILAR = [
  { number: 93, title: 'Restore IP Addresses', relation: 'similar_to', pattern: 'splitting digits into valid parts with a rule for each part' },
  { number: 22, title: 'Generate Parentheses', relation: 'similar_to', pattern: 'recursive choices that keep the result valid' },
  { number: 301, title: 'Remove Invalid Parentheses', relation: 'similar_to', pattern: 'a search that keeps only valid forms' },
];

export const template = {
  category: 'Backtracking',
  pattern: 'Split a digit string into valid numbers',
  templateName: 'split-digits-backtrack',
  title: 'Ambiguous coordinates',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Number of parts', text: 'Change the number of parts to split the digits into.' },
    { name: 'Count only', text: 'Count the valid forms rather than listing them.' },
    { name: 'Other formats', text: 'Change the part rule; the split search stays the same.' },
  ],
  patterns: [
    { name: 'Each cut is a choice', text: 'A cut between two digits creates two parts, each checked on its own.' },
    { name: 'Leading zero rule', text: 'A part with a leading zero is valid only when it is a single zero or has a decimal point after it.' },
    { name: 'Collect at the end', text: 'A full split is recorded only when every digit is used.' },
  ],
};
