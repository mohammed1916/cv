// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Turn each city into its own column with a conditional maximum per month.

const SIMILAR = [
  { number: 2252, title: 'Dynamic Pivoting of a Table', relation: 'variation_of', pattern: 'conditional maximum per fixed column' },
  { number: 1179, title: 'Reformat Department Table', relation: 'similar_to', pattern: 'one column per category' },
  { number: 1873, title: 'Calculate Special Bonus', relation: 'similar_to', pattern: 'CASE in a select' },
];

const CODE = `SELECT month,
  MAX(CASE WHEN city = 'Paris' THEN temperature END) AS Paris,
  MAX(CASE WHEN city = 'Rome' THEN temperature END) AS Rome
FROM Readings
GROUP BY month
ORDER BY month
`;

export const template = {
  category: 'Database',
  pattern: 'Pivot long rows into one column per key',
  templateName: 'long-to-wide-pivot',
  title: 'Reshape Data: Pivot',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'City list', text: 'Add one CASE column for each city.' },
    { name: 'Missing value', text: 'A missing city-month pair gives NULL.' },
    { name: 'Order', text: 'Sort rows by month for stable output.' },
  ],
  patterns: [
    { name: 'Long to wide', text: 'One row per month, one column per city.' },
    { name: 'Conditional max', text: 'CASE keeps the matching city before MAX.' },
    { name: 'Fixed columns', text: 'The column list is written out.' },
  ],
};
