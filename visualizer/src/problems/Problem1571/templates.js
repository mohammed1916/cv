// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the join then group: match rows on a shared key, compute a derived value, then sum per group.

const SIMILAR = [
  { number: 175, title: 'Combine Two Tables', relation: 'similar_to', pattern: 'left join on a shared key, keeping rows with no match' },
  { number: 176, title: 'Second Highest Salary', relation: 'similar_to', pattern: 'group or rank a column and read one position from the result' },
];

const CODE = `-- join the two tables on the shared key, then multiply the dimensions per product
SELECT w.name,
       SUM(w.units * p.width * p.length * p.height) AS volume
FROM warehouse AS w
JOIN products AS p ON p.product_id = w.product_id
GROUP BY w.name;
`;

export const template = {
  category: 'Database',
  pattern: 'Join, derive, then group',
  templateName: 'join-derive-group',
  title: 'Total volume stored per warehouse',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Join type', text: 'Use a left join when rows without a match must still appear, with zero or null values.' },
    { name: 'Derived value', text: 'Replace the product of dimensions with any per-row calculation before the sum.' },
    { name: 'Grouping key', text: 'Change the group column to report per product, per city, or per any other field.' },
  ],
  patterns: [
    { name: 'Compute before grouping', text: 'Derive the per-row value first, so the group only sums numbers.' },
    { name: 'Key must match', text: 'The join key decides which rows combine, so check it is unique on the side you read from.' },
    { name: 'Sum per group', text: 'One aggregate per group gives one output row per warehouse.' },
  ],
};
