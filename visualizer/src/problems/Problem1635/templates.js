// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template builds the list of months from a recursive walk, then joins each month to its statistics.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1193, title: 'Monthly Transactions I', relation: 'similar_to', pattern: 'groups rows by month and aggregates each group' },
  { number: 1075, title: 'Project Employees I', relation: 'similar_to', pattern: 'joins and groups to report one value per group' },
  { number: 1581, title: 'Customer Who Visited but Did Not Make Any Transactions', relation: 'similar_to', pattern: 'joins rows to a list of keys' },
];

export const template = {
  category: 'SQL grouping',
  pattern: 'Build a key list, then join',
  templateName: 'key-list-then-join',
  title: 'Hopper company statistics by month',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different period', text: 'Change the grouping from month to week or year.' },
    { name: 'Missing months', text: 'Keep months with no rides by joining onto the full list.' },
    { name: 'Other statistic', text: 'Change the aggregate per group.' },
  ],
  patterns: [
    { name: 'Full key list first', text: 'A list of every month makes sure no month is lost.' },
    { name: 'Join onto the list', text: 'Each month takes its statistics from the matching rows.' },
    { name: 'Zero for empty', text: 'A month with no rides reports zero.' },
  ],
};
