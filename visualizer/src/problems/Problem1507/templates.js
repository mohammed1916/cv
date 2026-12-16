// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Split, strip suffix, map month.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Split, strip suffix, map month',
  templateName: 'reformat-date',
  title: 'Reformat Date',
  similarProblems: [
    { number: 1360, title: 'Number of Days Between Two Dates', relation: 'general_pattern', pattern: 'parse a date string into its parts before using it' },
    { number: 1185, title: 'Day of the Week', relation: 'general_pattern', pattern: 'work from year, month and day parsed out of input' },
    { number: 468, title: 'Validate IP Address', relation: 'general_pattern', pattern: 'split a string on a separator and validate each part' },
  ],
  code: python,
  commonChanges: [
    { name: 'Other output format', text: 'Change the join order and separators, such as DD/MM/YYYY.' },
    { name: 'Longer month names', text: 'Map full names, or use the first three letters only.' },
    { name: 'Zero padding', text: 'Pad day and month to two digits; the year is already four.' },
  ],
  patterns: [
    { name: 'Split on spaces', text: 'The three parts are day, month and year, always in the same order.' },
    { name: 'Strip the ordinal', text: 'Drop the last two letters of the day, then pad it to two digits.' },
    { name: 'Lookup table', text: 'A small month table avoids a long if chain.' },
  ],
};
