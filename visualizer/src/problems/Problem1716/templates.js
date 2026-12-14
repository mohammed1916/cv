// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a loop over days that adds the weekday count, with a new week resetting the base amount.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1154, title: 'Day of the Year', relation: 'similar_to', pattern: 'date arithmetic over days' },
  { number: 1185, title: 'Day of the Week', relation: 'similar_to', pattern: 'a calendar count of days' },
  { number: 1360, title: 'Number of Days Between Two Dates', relation: 'similar_to', pattern: 'counting days by a rule' },
];

export const template = {
  category: 'Math',
  pattern: 'Weekly sum growth',
  templateName: 'weekly-sum-series',
  title: 'Calculate money in leetcode bank',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Closed form', text: 'Use a formula instead of a loop.' },
    { name: 'Other week rule', text: 'Change how much is added each week.' },
    { name: 'Daily total', text: 'Return the amount on a given day.' },
  ],
  patterns: [
    { name: 'Full weeks', text: 'Each full week adds a fixed amount more than the last.' },
    { name: 'Partial week', text: 'The last partial week is added separately.' },
    { name: 'Loop by day', text: 'A loop over the days gives the same answer.' },
  ],
};
