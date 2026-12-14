// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is count and divide: the denominator is the whole user table, and each contest's count is divided by it.
import { python } from './algorithm';

const SIMILAR = [
  { number: 586, title: 'Customer Placing the Largest Number of Orders', relation: 'similar_to', pattern: 'group rows by one key, count them, then pick the group with the highest count' },
  { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'count distinct members per group and keep the groups above a threshold' },
];

export const template = {
  category: 'SQL',
  pattern: 'Group count divided by the whole population',
  templateName: 'group-count-over-total',
  title: 'Percentage of users attending each contest',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Denominator', text: 'Changing the denominator to the registrations of each contest, rather than all users, changes the meaning of the percentage.' },
    { name: 'Rounding', text: 'Rounding is applied once to the final ratio, after the division, so small differences do not accumulate.' },
    { name: 'No registrations', text: 'A user with no registrations still counts in the denominator, and a contest with no registrations does not appear in the output.' },
  ],
  patterns: [
    { name: 'Count per group', text: 'Each contest is counted once per registered user, so the numerator is a group count.' },
    { name: 'Fixed denominator', text: 'The total number of users is computed once and reused for every contest.' },
    { name: 'Stable ordering', text: 'Ties on the percentage are broken by the contest id, so the output order is fixed.' },
  ],
};
