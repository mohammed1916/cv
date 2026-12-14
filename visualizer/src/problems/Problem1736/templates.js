// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy fill of hidden digits from the left, taking the largest value that keeps the time valid.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1154, title: 'Day of the Year', relation: 'similar_to', pattern: 'a time value built from parts' },
  { number: 1185, title: 'Day of the Week', relation: 'similar_to', pattern: 'a calendar value built from parts' },
  { number: 1360, title: 'Number of Days Between Two Dates', relation: 'similar_to', pattern: 'a rule over date parts' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Replace hidden digits with the largest value',
  templateName: 'largest-time-greedy',
  title: 'Latest time by replacing hidden digits',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Earliest time', text: 'Choose the smallest digit instead.' },
    { name: 'Other format', text: 'Change the time format for a different width.' },
    { name: 'Check validity', text: 'Reject combinations that are not valid times.' },
  ],
  patterns: [
    { name: 'Largest digit first', text: 'Each hidden digit takes the largest value that keeps the time valid.' },
    { name: 'Hours before minutes', text: 'Hours are filled before minutes, since the hour limit depends on its tens digit.' },
    { name: 'One pass', text: 'Each digit is set once.' },
  ],
};
