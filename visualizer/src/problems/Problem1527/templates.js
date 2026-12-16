// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Prefix match on codes.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Prefix match on codes',
  templateName: 'patients-with-a-condition',
  title: 'Patients With a Condition',
  similarProblems: [
    { number: 1517, title: 'Find Users With Valid E-Mails', relation: 'similar_to', pattern: 'filter by a text pattern on a column' },
    { number: 1667, title: 'Fix Names in a Table', relation: 'general_pattern', pattern: 'string functions on one column' },
    { number: 1683, title: 'Invalid Tweets', relation: 'general_pattern', pattern: 'filter rows by a string test' },
  ],
  code: python,
  commonChanges: [
    { name: 'Start of any word', text: 'Match the code at the start of the string or after a space, not only at the start.' },
    { name: 'Another prefix', text: 'Replace the prefix text in the pattern.' },
    { name: 'Case handling', text: 'Use a case-insensitive compare when codes may be written in lower case.' },
  ],
  patterns: [
    { name: 'Space before the match', text: 'Testing for a space before the code matches a code in the middle of the text.' },
    { name: 'Start-of-string test', text: 'A second test matches a code at the start, where no space precedes it.' },
    { name: 'Whole-code prefix', text: 'Checking only the start avoids matching the same letters in the middle of a code.' },
  ],
};
