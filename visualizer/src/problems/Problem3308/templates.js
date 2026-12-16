-- Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
-- The template is a ranking per group: compute a score per driver, then keep the top row in each group.

export const template = {
  category: 'SQL',
  pattern: 'Top row per group with a window function',
  templateName: 'sql-top-per-group',
  title: 'Find top performing driver',
  similarProblems: [
    { number: 184, title: 'Department Highest Salary', relation: 'similar_to', pattern: 'top row inside each group' },
    { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'rank inside each group and keep the top few' },
  ],
  code: `WITH scored AS (
    SELECT driver_id, AVG(rating) AS avg_rating,
           ROW_NUMBER() OVER (ORDER BY AVG(rating) DESC, driver_id) AS rn
    FROM trips
    GROUP BY driver_id
)
SELECT driver_id, avg_rating FROM scored WHERE rn = 1;
`,
  commonChanges: [
    { name: 'Score', text: 'Change the aggregate in the score; the top-row filter stays the same.' },
    { name: 'Group', text: 'Partition the window by a group column to get one top row per group.' },
  ],
  patterns: [
    { name: 'Row number filter', text: 'Number the rows in order, then keep the first.' },
  ],
};
