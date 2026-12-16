// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the stacked medal table: stack the three medal columns into one table, then group and filter by counts and streaks.

const SIMILAR = [
  { number: 180, title: 'Consecutive Numbers', relation: 'variation_of', pattern: 'look for runs of consecutive ids within a grouped table' },
  { number: 175, title: 'Combine Two Tables', relation: 'similar_to', pattern: 'combine two tables on a shared key before grouping' },
];

const CODE = `-- stack the medal columns into one table, then count per user
WITH medals AS (
  SELECT gold_medal AS user_id, contest_id, 'gold' AS medal FROM contests
  UNION ALL
  SELECT silver_medal, contest_id, 'silver' FROM contests
  UNION ALL
  SELECT bronze_medal, contest_id, 'bronze' FROM contests
)
SELECT user_id FROM medals GROUP BY user_id
HAVING SUM(medal = 'gold') >= 3 OR MAX(streak) >= 3;
`;

export const template = {
  category: 'Database',
  pattern: 'Stack columns, then group',
  templateName: 'stack-group-filter',
  title: 'Users who won enough medals or a streak of contests',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Stacking', text: 'Use a union of the same shape for every category column, then aggregate once.' },
    { name: 'Streak test', text: 'A run of consecutive ids is checked by comparing each id with the one after it.' },
    { name: 'Threshold', text: 'Change the count threshold or combine it with a second condition using OR.' },
  ],
  patterns: [
    { name: 'One long table', text: 'Columns that mean the same thing become rows, so grouping works on one table.' },
    { name: 'Conditions per group', text: 'Each group is kept or dropped by its aggregate values.' },
    { name: 'Union keeps duplicates', text: 'Use union all when every medal row must count, so no row is merged away.' },
  ],
};
