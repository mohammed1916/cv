// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count friends in both directions, then divide each count by the number of distinct users.

const SIMILAR = [
  { number: 1951, title: 'All the Pairs With the Maximum Number of Common Followers', relation: 'similar_to', pattern: 'pair counts in SQL' },
  { number: 1141, title: 'User Activity for the Past 30 Days I', relation: 'similar_to', pattern: 'group by with a date filter' },
  { number: 1251, title: 'Average Selling Price', relation: 'similar_to', pattern: 'weighted average per group' },
];

const CODE = `WITH pairs AS (
  SELECT user1 AS user_id, user2 AS friend FROM Friendship
  UNION
  SELECT user2, user1 FROM Friendship)
SELECT p.user_id,
  COUNT(*) * 100.0 / (SELECT COUNT(DISTINCT user_id) FROM Users) AS percent
FROM pairs p GROUP BY p.user_id
`;

export const template = {
  category: 'Database',
  pattern: 'Count friendships both ways, divide',
  templateName: 'friend-count-percent',
  title: 'Popularity Percentage',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Distinct users', text: 'Divide by the number of distinct users.' },
    { name: 'Both directions', text: 'A friendship counts for each side.' },
    { name: 'Rounding', text: 'Round to the number of places the rule asks for.' },
  ],
  patterns: [
    { name: 'Two directions', text: 'Union the pairs so both users see the link.' },
    { name: 'Denominator subquery', text: 'A single subquery counts users.' },
    { name: 'Percent scale', text: 'Multiply before dividing to keep decimals.' },
  ],
};
