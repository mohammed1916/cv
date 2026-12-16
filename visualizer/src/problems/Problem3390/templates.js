-- Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
-- The template is a streak in rows: number consecutive successes per team, then keep the longest run.

export const template = {
  category: 'SQL',
  pattern: 'Consecutive run by gaps and islands',
  templateName: 'sql-streak-islands',
  title: 'Longest team pass streak',
  similarProblems: [
    { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'a run of matching rows' },
    { number: 1454, title: 'Active Users', relation: 'similar_to', pattern: 'group consecutive dates' },
  ],
  code: `WITH numbered AS (
    SELECT team_id, match_id, success,
           ROW_NUMBER() OVER (PARTITION BY team_id ORDER BY match_id) AS rn,
           ROW_NUMBER() OVER (PARTITION BY team_id, success ORDER BY match_id) AS grp
    FROM passes
),
streaks AS (
    SELECT team_id, COUNT(*) AS streak
    FROM numbered
    WHERE success = 1
    GROUP BY team_id, rn - grp
)
SELECT team_id, MAX(streak) AS longest_streak
FROM streaks
GROUP BY team_id
ORDER BY team_id;
`,
  commonChanges: [
    { name: 'Streak value', text: 'Change the success test to count another kind of streak.' },
  ],
  patterns: [
    { name: 'Islands', text: 'A constant difference between two row numbers marks one consecutive run.' },
  ],
};
