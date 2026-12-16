// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template totals spend per user and product, then keeps each user's top total with a join on that maximum.

const SIMILAR = [
  { number: 1407, title: 'Top Travellers', relation: 'similar_to', pattern: 'aggregate per user, then keep the top value' },
  { number: 1321, title: 'Restaurant Growth', relation: 'similar_to', pattern: 'window sums grouped by a key' },
];

const CODE = `WITH spend AS (
  SELECT s.user_id, s.product_id, SUM(s.quantity * p.price) AS total
  FROM Sales s
  JOIN Product p ON p.product_id = s.product_id
  GROUP BY s.user_id, s.product_id
),
best AS (
  SELECT user_id, MAX(total) AS top_total
  FROM spend
  GROUP BY user_id
)
SELECT spend.user_id, spend.product_id
FROM spend
JOIN best ON best.user_id = spend.user_id AND best.top_total = spend.total
ORDER BY spend.user_id, spend.product_id`;

export const template = {
  category: 'Database',
  pattern: 'Maximum per group with a join back',
  templateName: 'sql-max-per-group-join',
  title: 'Product sales analysis IV',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Ties', text: 'The join returns every product that equals the maximum, so ties all appear.' },
    { name: 'Spend formula', text: 'Change the SUM expression to use another measure per sale.' },
    { name: 'Group key', text: 'Grouping by user and product sets the level at which the maximum is taken.' },
  ],
  patterns: [
    { name: 'Two-step aggregate', text: 'First total each pair, then take the maximum per user.' },
    { name: 'Join on the maximum', text: 'Matching on the maximum value keeps only the top rows per user.' },
    { name: 'Ordered result', text: 'ORDER BY gives a stable list by user and product.' },
  ],
};
