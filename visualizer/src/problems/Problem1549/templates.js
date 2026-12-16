// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find the latest date per group with a correlated maximum, then join for labels.

const SIMILAR = [
  { number: 262, title: 'Trips and Users', relation: 'similar_to', pattern: 'filter rows, then aggregate per group' },
  { number: 184, title: 'Department Highest Salary', relation: 'variation_of', pattern: 'maximum per group, joined back to the rows' },
  { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'rank rows inside each group' },
];

const CODE = `SELECT p.product_name, p.product_id, o.order_id, o.order_date
FROM Orders o
JOIN Products p ON p.product_id = o.product_id
WHERE o.order_date = (
  SELECT MAX(o2.order_date) FROM Orders o2
  WHERE o2.product_id = o.product_id)
ORDER BY p.product_name, p.product_id, o.order_id
`;

export const template = {
  category: 'Database',
  pattern: 'Maximum date per product, then join',
  templateName: 'latest-per-group',
  title: 'The Most Recent Orders for Each Product',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Ties', text: 'Keep all rows that share the maximum date, unless the rule picks one.' },
    { name: 'Group key', text: 'Change product_id to any other grouping column.' },
    { name: 'Ordering', text: 'Sort by the names the output asks for.' },
  ],
  patterns: [
    { name: 'Correlated maximum', text: 'A subquery finds the latest date for the row’s own group.' },
    { name: 'Join for labels', text: 'Attach readable names after the filter.' },
    { name: 'Stable order', text: 'Break ties with an id so results compare cleanly.' },
  ],
};
