// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template joins the transfers to each user, sums the amounts by sign, and adds the total to the starting balance.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1068, title: 'Product Sales Analysis I', relation: 'similar_to', pattern: 'joins rows and sums an amount' },
  { number: 1581, title: 'Customer Who Visited but Did Not Make Any Transactions', relation: 'similar_to', pattern: 'joins rows per customer' },
  { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'groups rows and aggregates each group' },
];

export const template = {
  category: 'SQL joins and sums',
  pattern: 'Join, then sum per user',
  templateName: 'join-sum-per-user',
  title: 'Users with balances after transfers',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Only one direction', text: 'Sum only the incoming or only the outgoing transfers.' },
    { name: 'Users with no transfers', text: 'Keep users with no transfers by using a left join.' },
    { name: 'Other aggregate', text: 'Report the largest transfer instead of the total.' },
  ],
  patterns: [
    { name: 'Sign by direction', text: 'Incoming and outgoing amounts are signed before the sum.' },
    { name: 'Coalesce missing sums', text: 'A user with no matching rows gets zero, not a missing value.' },
    { name: 'Group then add start', text: 'The sum per user is added to the starting balance.' },
  ],
};
