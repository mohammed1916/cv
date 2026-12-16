// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1185, title: 'Day of the Week', relation: 'similar_to', pattern: 'month prefix sum with leap check' },
  { number: 1360, title: 'Number of Days Between Two Dates', relation: 'similar_to', pattern: 'month prefix sum with leap check' },
  { number: 1507, title: 'Reformat Date', relation: 'similar_to', pattern: 'month prefix sum with leap check' },
];

export const template = {
  category: 'Math',
  pattern: 'Month prefix sum with leap check',
  templateName: 'month-prefix-leap',
  title: 'Day of the Year',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Calendar', text: 'Change the table of month lengths for other calendars.' },
    { name: 'Leap rule', text: 'Use the divisible-by-4, not-100-unless-400 rule.' },
  ],
  patterns: [
    { name: 'Prefix over months', text: 'Sum a fixed array up to the month.' },
    { name: 'Leap adjustment', text: 'Add one day only after February in leap years.' },
  ],
};
