// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the join, multiply, then group: join each sale to its price, multiply, and sum per user.

const SIMILAR = [
  { number: 1068, title: 'Product Sales Analysis I', relation: 'variation_of', pattern: 'join sales to products on the product id' },
  { number: 1069, title: 'Product Sales Analysis II', relation: 'similar_to', pattern: 'join, then aggregate per product' },
];

const CODE = `-- join each sale to its product, multiply, then total per user
SELECT s.user_id, SUM(s.quantity * p.price) AS total_amount
FROM sales AS s
JOIN product AS p ON p.product_id = s.product_id
GROUP BY s.user_id
ORDER BY total_amount DESC, s.user_id ASC;
`;

export const template = {
  category: 'Database',
  pattern: 'Join, multiply, then group and sort',
  templateName: 'join-multiply-group-sort',
  title: 'Total spend per user from sales and prices',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Calculated column', text: 'Replace the product with the value the question asks for, then sum it the same way.' },
    { name: 'Sort rule', text: 'Change the order direction or the tie break to match the required output.' },
    { name: 'Missing product', text: 'Use an inner join when unmatched sales should disappear, or a left join when they should show.' },
  ],
  patterns: [
    { name: 'Derive before grouping', text: 'Each sale row gets its amount first, so the group only adds numbers.' },
    { name: 'Explicit sort keys', text: 'A second key sorts ties, which keeps the order fixed.' },
    { name: 'Join key', text: 'The join on the product id gives each sale its price exactly once.' },
  ],
};
