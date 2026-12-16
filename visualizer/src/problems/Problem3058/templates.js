// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Treat friendships as undirected pairs, drop duplicates, and keep only the pairs whose two users share no friend.

const SIMILAR = [
  { number: 1951, title: 'All the Pairs With the Maximum Number of Common Followers', relation: 'similar_to', pattern: 'pair counts with a self join' },
  { number: 1699, title: 'Number of Calls Between Two Persons', relation: 'similar_to', pattern: 'unordered pair key' },
  { number: 1581, title: 'Customer Who Visited but Did Not Make Any Transactions', relation: 'similar_to', pattern: 'anti join' },
];

const CODE = `SELECT DISTINCT LEAST(f.user1, f.user2) AS user1, GREATEST(f.user1, f.user2) AS user2
FROM Friends f
WHERE NOT EXISTS (
  SELECT 1 FROM Friends a JOIN Friends b
    ON a.user2 = b.user2 AND a.user1 = f.user1 AND b.user1 = f.user2)
`;

export const template = {
  category: 'Database',
  pattern: 'Undirected pairs with a NOT EXISTS check',
  templateName: 'pairs-no-common',
  title: 'Friends With No Mutual Friends',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Undirected', text: 'Each friendship is one unordered pair.' },
    { name: 'Mutual check', text: 'The NOT EXISTS subquery looks for a shared friend.' },
    { name: 'Duplicates', text: 'DISTINCT removes repeated pairs.' },
  ],
  patterns: [
    { name: 'Canonical pair', text: 'Sort the two ids so both directions match.' },
    { name: 'Anti join', text: 'NOT EXISTS keeps pairs with no common friend.' },
    { name: 'Subquery shape', text: 'The inner join tests for a third user.' },
  ],
};
