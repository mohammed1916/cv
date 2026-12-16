// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template turns each store column into rows with UNION ALL, then drops the missing prices.

const SIMILAR = [
  { number: 1454, title: 'Active Users', relation: 'similar_to', pattern: 'filter rows from a set of sources' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'one row per candidate, filtered afterwards' },
];

const CODE = `WITH unpivoted AS (
  SELECT product_id, 'store1' AS store, store1 AS price FROM Products
  UNION ALL
  SELECT product_id, 'store2' AS store, store2 AS price FROM Products
  UNION ALL
  SELECT product_id, 'store3' AS store, store3 AS price FROM Products
)
SELECT product_id, store, price
FROM unpivoted
WHERE price IS NOT NULL
ORDER BY product_id, store`;

export const template = {
  category: 'Database',
  pattern: 'Unpivot columns with UNION ALL',
  templateName: 'sql-unpivot-union-all',
  title: 'Dynamic unpivoting of a table',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'More stores', text: 'Add one SELECT per store column, joined with UNION ALL.' },
    { name: 'Missing price', text: 'A NULL price means the product is not sold there, so the WHERE clause removes it.' },
    { name: 'Output order', text: 'ORDER BY gives a stable list by product and store.' },
  ],
  patterns: [
    { name: 'Columns to rows', text: 'Each store column becomes its own set of rows with a store label.' },
    { name: 'UNION ALL keeps rows', text: 'UNION ALL stacks the sets without removing any row.' },
    { name: 'Filter after stacking', text: 'Rows with no price are dropped once every store is in one table.' },
  ],
};
