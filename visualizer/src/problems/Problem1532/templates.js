// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template ranks each customer's orders from newest to oldest and keeps the top three.

const SIMILAR = [
  { number: 185, title: 'Department Top Three Salaries', relation: 'variation_of', pattern: 'rank within each group and keep the first few' },
  { number: 176, title: 'Second Highest Salary', relation: 'similar_to', pattern: 'rank the values and pick a position' },
];

const CODE = `SELECT name, order_date, order_id
FROM (
    SELECT c.name, o.order_date, o.order_id,
           ROW_NUMBER() OVER (
               PARTITION BY o.customer_id
               ORDER BY o.order_date DESC, o.order_id DESC
           ) AS rn
    FROM Orders AS o
    JOIN Customers AS c ON c.customer_id = o.customer_id
) AS ranked
WHERE rn <= 3
ORDER BY name, order_date DESC, order_id DESC;
`;

export const template = {
  category: 'Database',
  pattern: 'Top N per group with a window rank',
  templateName: 'window-top-n-per-group',
  title: 'Most recent orders for each customer',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'N value', text: 'Change the rank cut-off in the outer WHERE.' },
    { name: 'Tie handling', text: 'Use RANK instead of ROW_NUMBER when tied rows must all be kept.' },
    { name: 'Sort key', text: 'Sort by the field that defines recent, such as a timestamp with an id tie break.' },
  ],
  patterns: [
    { name: 'Partition then order', text: 'Each customer is a partition; orders are ranked inside it.' },
    { name: 'Filter after ranking', text: 'Window functions cannot appear in WHERE, so the ranking sits in a subquery.' },
    { name: 'Stable tie break', text: 'Add the id as a second sort key so the output is deterministic.' },
  ],
};
