// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count shared followers for each ordered pair, then keep every pair with the top count.

const SIMILAR = [
  { number: 176, title: 'Second Highest Salary', relation: 'similar_to', pattern: 'rank values inside SQL' },
  { number: 184, title: 'Department Highest Salary', relation: 'variation_of', pattern: 'maximum per group, joined back' },
  { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'window ranking' },
];

const CODE = `WITH pair_counts AS (
  SELECT a.user_id AS user1_id, b.user_id AS user2_id, COUNT(*) AS common
  FROM Relations a
  JOIN Relations b ON a.follower_id = b.follower_id AND a.user_id < b.user_id
  GROUP BY a.user_id, b.user_id)
SELECT user1_id, user2_id FROM pair_counts
WHERE common = (SELECT MAX(common) FROM pair_counts)
`;

export const template = {
  category: 'Database',
  pattern: 'Pair counts, then keep the maximum',
  templateName: 'pair-counts-max',
  title: 'All the Pairs With the Maximum Number of Common Followers',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Ties', text: 'Keep every pair that reaches the maximum.' },
    { name: 'Ordering', text: 'Use the smaller id first to avoid duplicate pairs.' },
    { name: 'Empty table', text: 'No pairs means an empty result.' },
  ],
  patterns: [
    { name: 'Self join on a follower', text: 'Pair users who share a follower row.' },
    { name: 'Max over the CTE', text: 'A subquery returns the top count.' },
    { name: 'Canonical order', text: 'The less-than test stops mirrored pairs.' },
  ],
};
