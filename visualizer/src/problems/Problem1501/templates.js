// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template averages a value per group and keeps the groups whose average passes a threshold.

const SIMILAR = [
  { number: 1581, title: 'Customer Who Visited but Did Not Make Any Transactions', relation: 'similar_to', pattern: 'join and filter on an aggregate condition' },
  { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'group, aggregate and filter groups with HAVING' },
];

const CODE = `WITH paid AS (
    SELECT country_id, SUM(amount) AS total
    FROM Payments
    GROUP BY country_id
)
SELECT c.name AS country
FROM Countries AS c
JOIN paid AS p ON p.country_id = c.id
GROUP BY c.name
HAVING AVG(p.total) > 1000;
`;

export const template = {
  category: 'Database',
  pattern: 'Aggregate, join and having',
  templateName: 'aggregate-then-threshold',
  title: 'Countries whose average payments pass a threshold',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Threshold type', text: 'Change the HAVING test to a minimum count, a sum or a range.' },
    { name: 'Extra lookup', text: 'Add a join to a mapping table when the group key is stored in another table.' },
    { name: 'Output columns', text: 'Select only the names requested by the question.' },
  ],
  patterns: [
    { name: 'Aggregate before join', text: 'Summarise the detail rows first, then join the summary to the lookup.' },
    { name: 'Filter groups, not rows', text: 'HAVING tests each group after aggregation.' },
    { name: 'Inner join drops unmatched rows', text: 'Keys without a match are excluded automatically.' },
  ],
};
