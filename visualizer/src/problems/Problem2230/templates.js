// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template scans each purchase once, keeps a user when a row falls in the window with enough amount, and returns sorted users.

const SIMILAR = [
  { number: 511, title: 'Game Play Analysis I', relation: 'similar_to', pattern: 'filter rows, then report one result per user' },
  { number: 1873, title: 'Calculate Special Bonus', relation: 'similar_to', pattern: 'row conditions decide the output per row' },
];

const CODE = `SELECT DISTINCT user_id
FROM Purchases
WHERE time_stamp BETWEEN :start AND :end
  AND amount >= :min_amount
ORDER BY user_id`;

export const template = {
  category: 'Database',
  pattern: 'Filter rows, then distinct users',
  templateName: 'sql-filter-distinct',
  title: 'The users that are eligible for discount',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Interval ends', text: 'BETWEEN includes both ends, so a purchase exactly at start or end still counts.' },
    { name: 'Amount threshold', text: 'Change the >= comparison to make the minimum strict if the rule requires it.' },
    { name: 'Duplicate users', text: 'DISTINCT lists a user once even when several purchases qualify.' },
  ],
  patterns: [
    { name: 'Row-level predicate', text: 'Both the time and the amount are tested per purchase before any user is grouped.' },
    { name: 'Set of users', text: 'A user with several qualifying rows is still one result.' },
    { name: 'Sorted output', text: 'The result is sorted by user identifier.' },
  ],
};
