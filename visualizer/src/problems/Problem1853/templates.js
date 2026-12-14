// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is parse then reformat: split the value into fixed parts, then rebuild it in the new layout.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1148, title: 'Article Views I', relation: 'similar_to', pattern: 'filter rows by one condition, then project and order the columns' },
  { number: 1517, title: 'Find Users With Valid E-Mails', relation: 'similar_to', pattern: 'match each string against a fixed pattern and keep only the matching rows' },
];

export const template = {
  category: 'SQL',
  pattern: 'Split fixed parts, then rebuild in a new layout',
  templateName: 'split-then-reformat',
  title: 'Convert a date to a day name and month name',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different layout', text: 'Changing the output layout only changes the final formatting step; the parsing stays the same.' },
    { name: 'Leap day', text: 'A leap day has its own weekday, so the weekday comes from the calendar and not from the day count alone.' },
    { name: 'Single-digit day', text: 'The day is written with a leading zero when it has one digit, so the layout always has two day digits.' },
  ],
  patterns: [
    { name: 'Parse once', text: 'Each date is split into its year, month and day before any output is built.' },
    { name: 'Look up names', text: 'The month name comes from a fixed list, so it is read by index rather than computed.' },
    { name: 'Rebuild in order', text: 'The output is assembled from the parts in the requested order, which keeps the layout easy to change.' },
  ],
};
