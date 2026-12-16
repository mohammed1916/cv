// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Score each team with 3 points per win and 1 per draw, then rank teams by points so tied teams share a rank.

const SIMILAR = [
  { number: 1212, title: 'Team Scores in Football Tournament', relation: 'similar_to', pattern: 'points per team from results' },
  { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'rank inside each group' },
  { number: 176, title: 'Second Highest Salary', relation: 'similar_to', pattern: 'rank values inside SQL' },
];

const CODE = `SELECT team_name,
  SUM(CASE WHEN result = 'win' THEN 3 WHEN result = 'draw' THEN 1 ELSE 0 END) AS points,
  RANK() OVER (ORDER BY SUM(CASE WHEN result = 'win' THEN 3 WHEN result = 'draw' THEN 1 ELSE 0 END) DESC) AS place
FROM Results GROUP BY team_name
`;

export const template = {
  category: 'Database',
  pattern: 'Points per team with a rank',
  templateName: 'points-rank-window',
  title: 'Premier League Table Ranking',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Points rule', text: 'Change the points for a win and a draw.' },
    { name: 'Ties', text: 'Equal points share a rank.' },
    { name: 'Ordering', text: 'Sort by points and then by name.' },
  ],
  patterns: [
    { name: 'Points from results', text: 'A CASE expression scores each result.' },
    { name: 'Rank function', text: 'RANK gives tied teams the same place.' },
    { name: 'Stable order', text: 'Break ties with the name.' },
  ],
};
