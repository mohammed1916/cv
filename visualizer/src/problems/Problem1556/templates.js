// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a right-to-left grouping of digits, inserting a separator after every three digits.
import { python } from './algorithm';

const SIMILAR = [
  { number: 8, title: 'String to Integer (atoi)', relation: 'similar_to', pattern: 'a pass over digit characters' },
  { number: 468, title: 'Validate IP Address', relation: 'similar_to', pattern: 'splitting text into groups and checking them' },
  { number: 165, title: 'Compare Version Numbers', relation: 'similar_to', pattern: 'a comparison of groups of digits' },
];

export const template = {
  category: 'String',
  pattern: 'Insert separators from the right',
  templateName: 'right-group-separator',
  title: 'Thousand separator',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other group size', text: 'Change the group size; the grouping rule stays the same.' },
    { name: 'Decimal part', text: 'Keep the part after a decimal point separate.' },
    { name: 'Left to right', text: 'Group from the left instead.' },
  ],
  patterns: [
    { name: 'Group from the right', text: 'Each group has three digits counted from the end.' },
    { name: 'Separator between groups', text: 'A separator goes between two groups, not at the start.' },
    { name: 'Build backwards', text: 'The result is built from the last digit first.' },
  ],
};
