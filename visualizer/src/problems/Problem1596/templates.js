// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts orders per customer and product, then keeps the most frequent product per customer.

const SIMILAR = [
  { number: 1193, title: 'Monthly Transactions I', relation: 'similar_to', pattern: 'group rows and aggregate per key' },
  { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'group and filter by count' },
];

const CODE = `WITH counts AS (
    SELECT customer_id, product_id, COUNT(*) AS times
    FROM Orders
    GROUP BY customer_id, product_id
), ranked AS (
    SELECT customer_id, product_id, times,
           RANK() OVER (PARTITION BY customer_id ORDER BY times DESC) AS rk
    FROM counts
)
SELECT customer_id, product_id
FROM ranked
WHERE rk = 1
ORDER BY customer_id, product_id;
`;

export const template = {
  category: 'Database',
  pattern: 'Count then rank within each group',
  templateName: 'count-rank-per-group',
  title: 'Most frequently ordered product for each customer',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Tie handling', text: 'RANK keeps every tied product; ROW_NUMBER keeps one.' },
    { name: 'Weighting', text: 'Sum a quantity column instead of counting rows.' },
    { name: 'Group key', text: 'Partition by a different entity when the grouping is not the customer.' },
  ],
  patterns: [
    { name: 'Aggregate first', text: 'Reduce detail rows to one count per pair before ranking.' },
    { name: 'Rank per partition', text: 'Each customer is ranked on their own counts.' },
    { name: 'Keep the top rank', text: 'Filter rank equal to one in an outer query.' },
  ],
};
