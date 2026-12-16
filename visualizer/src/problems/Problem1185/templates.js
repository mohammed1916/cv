// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1154, title: 'Day of the Year', relation: 'similar_to', pattern: 'day offset modulo seven' },
  { number: 1360, title: 'Number of Days Between Two Dates', relation: 'similar_to', pattern: 'day offset modulo seven' },
  { number: 1507, title: 'Reformat Date', relation: 'similar_to', pattern: 'day offset modulo seven' },
];

export const template = {
  category: 'Math',
  pattern: 'Day offset modulo seven',
  templateName: 'day-offset-mod7',
  title: 'Day of the Week',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Anchor date', text: 'Change the reference date and weekday.' },
    { name: 'Calendar', text: 'Change leap rules for another calendar.' },
  ],
  patterns: [
    { name: 'Count then mod', text: 'Total days modulo seven selects the weekday.' },
    { name: 'Month length table', text: 'Sum months before the target month.' },
  ],
};
