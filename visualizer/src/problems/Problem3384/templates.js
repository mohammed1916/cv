-- Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
-- The template is a grouped rate: compute the pass rate per team, then keep the team with the best rate.

export const template = {
  category: 'SQL',
  pattern: 'Grouped rate with a filter',
  templateName: 'sql-grouped-rate',
  title: 'Team dominance by pass success',
  similarProblems: [
    { number: 1873, title: 'Calculate Special Bonus', relation: 'similar_to', pattern: 'a conditional value per row' },
    { number: 586, title: 'Customer Placing the Largest Number of Orders', relation: 'similar_to', pattern: 'count rows per group and pick one group' },
  ],
  code: `SELECT team_id,
       SUM(CASE WHEN success = 1 THEN 1 ELSE 0 END) / COUNT(*) AS pass_rate
FROM passes
GROUP BY team_id
ORDER BY pass_rate DESC, team_id
LIMIT 1;
`,
  commonChanges: [
    { name: 'Rate', text: 'Change the success test inside the CASE; the grouped rate stays.' },
  ],
  patterns: [
    { name: 'Conditional rate', text: 'Count only the successful rows in the numerator.' },
  ],
};
