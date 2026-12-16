// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Turn each store into its own column with a conditional maximum per product.

const SIMILAR = [
  { number: 1179, title: 'Reformat Department Table', relation: 'similar_to', pattern: 'one column per category with CASE' },
  { number: 1645, title: 'Hopper Company Queries I', relation: 'similar_to', pattern: 'grouped counts per category' },
  { number: 1907, title: 'Count Salary Categories', relation: 'similar_to', pattern: 'bucket rows by a rule' },
];

const CODE = `SELECT product_id,
  MAX(CASE WHEN store = 'north' THEN price END) AS north,
  MAX(CASE WHEN store = 'south' THEN price END) AS south,
  MAX(CASE WHEN store = 'west' THEN price END) AS west
FROM Products
GROUP BY product_id
`;

export const template = {
  category: 'Database',
  pattern: 'Conditional max per fixed column',
  templateName: 'conditional-pivot',
  title: 'Dynamic Pivoting of a Table',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Store list', text: 'Add or remove a CASE column for each store.' },
    { name: 'Missing price', text: 'A store without a row gives NULL in that column.' },
    { name: 'Dynamic columns', text: 'Build the column list from the data when the stores change.' },
  ],
  patterns: [
    { name: 'One row per key', text: 'GROUP BY turns many store rows into one product row.' },
    { name: 'Conditional aggregate', text: 'CASE keeps only the matching store before MAX.' },
    { name: 'Sorted columns', text: 'Keep the column order fixed for comparison.' },
  ],
};
