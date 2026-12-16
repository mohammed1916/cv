// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Pattern match on a column.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Pattern match on a column',
  templateName: 'find-users-with-valid-e-mails',
  title: 'Find Users With Valid E-Mails',
  similarProblems: [
    { number: 1527, title: 'Patients With a Condition', relation: 'similar_to', pattern: 'filter rows by a text pattern on one column' },
    { number: 1667, title: 'Fix Names in a Table', relation: 'general_pattern', pattern: 'string functions applied to a column' },
    { number: 1683, title: 'Invalid Tweets', relation: 'general_pattern', pattern: 'row filter by a string property' },
  ],
  code: python,
  commonChanges: [
    { name: 'Other domain', text: 'Replace the fixed domain with a different suffix in the pattern.' },
    { name: 'Case rules', text: 'Add case-insensitive matching if mixed-case domains are allowed.' },
    { name: 'Prefix rule', text: 'Tighten or loosen the allowed characters in the prefix.' },
  ],
  patterns: [
    { name: 'Anchor both ends', text: 'Start and end anchors stop partial matches inside a longer string.' },
    { name: 'Escape special characters', text: 'The period and the at-sign need care, since a period matches any character in a regex.' },
    { name: 'First character', text: 'The first character is restricted to a letter, so it is tested separately.' },
  ],
};
