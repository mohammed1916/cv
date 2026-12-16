-- Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
-- The template is a ranking over grouped points, computed with a window function.

export const template = {
  category: 'SQL',
  pattern: 'Rank rows with a window function',
  templateName: 'sql-window-rank',
  title: 'Premier league table ranking',
  similarProblems: [
    { number: 178, title: 'Rank Scores', relation: 'similar_to', pattern: 'dense ranking over one ordered column' },
    { number: 184, title: 'Department Highest Salary', relation: 'similar_to', pattern: 'top row inside each group' },
  ],
  code: `SELECT team_id,
       SUM(points) AS total_points,
       DENSE_RANK() OVER (ORDER BY SUM(points) DESC) AS team_rank
FROM match_points
GROUP BY team_id
ORDER BY team_rank, team_id;
`,
  commonChanges: [
    { name: 'Tie rule', text: 'Use RANK instead of DENSE_RANK when ties should leave gaps.' },
    { name: 'Score', text: 'Change the aggregate in SUM to another score when the rule differs.' },
  ],
  patterns: [
    { name: 'Group then rank', text: 'Aggregate per group first, then rank the aggregated rows.' },
  ],
};
