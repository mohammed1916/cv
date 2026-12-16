// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Split then validate each group.
import { python } from './algorithm';

const SIMILAR = [
  { number: 93, title: 'Restore IP Addresses', relation: 'similar_to', pattern: 'splits a digit string into dotted groups with range checks' },
  { number: 8, title: 'String to Integer (atoi)', relation: 'similar_to', pattern: 'parses text with strict character rules' },
  { number: 65, title: 'Valid Number', relation: 'similar_to', pattern: 'validates a string against a format rule' },
];

export const template = {
  category: 'String parsing',
  pattern: 'Split then validate each group',
  templateName: 'split-validate-groups',
  title: 'Validate IP Address',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other format', text: 'Swap the group count and the allowed characters to check a different address style.' },
    { name: 'Return the parts', text: 'Return the parsed groups instead of a yes or no.' },
  ],
  patterns: [
    { name: 'Count the groups', text: 'A fixed number of groups is the first cheap check.' },
    { name: 'Check each group', text: 'Each group must match its own length, character and range rule.' },
  ],
};
