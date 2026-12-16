// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts qualifying rows per table, then compares the two counts with a CASE.

const SIMILAR = [
  { number: 1873, title: 'Calculate Special Bonus', relation: 'similar_to', pattern: 'a CASE expression chooses a value per row' },
  { number: 511, title: 'Game Play Analysis I', relation: 'similar_to', pattern: 'aggregate per group, then report one value' },
];

const CODE = `WITH ny AS (
  SELECT COUNT(*) AS strong FROM NewYork WHERE score >= 90
),
ca AS (
  SELECT COUNT(*) AS strong FROM California WHERE score >= 90
)
SELECT CASE WHEN ny.strong > ca.strong THEN 'New York University'
            WHEN ny.strong < ca.strong THEN 'California University'
            ELSE 'No Winner' END AS winner
FROM ny CROSS JOIN ca`;

export const template = {
  category: 'Database',
  pattern: 'Count with a filter, then compare counts',
  templateName: 'sql-count-compare',
  title: 'The winner university',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Filter threshold', text: 'Change the score cutoff in the WHERE clause; the counts follow.' },
    { name: 'Tie rule', text: 'Equal counts fall through to the ELSE branch, which is the tie outcome.' },
    { name: 'More groups', text: 'Add one CTE per group and compare them with a larger CASE or a MAX over the counts.' },
  ],
  patterns: [
    { name: 'Filter before counting', text: 'Apply the row condition inside each CTE so each count is a single number.' },
    { name: 'Cross join single rows', text: 'Each CTE returns one row, so a CROSS JOIN places both counts side by side.' },
    { name: 'Explicit tie branch', text: 'Check the greater-than and less-than cases first, then return the tie label.' },
  ],
};
