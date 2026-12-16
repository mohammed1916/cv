-- Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
-- The template is a recursive walk over a manager-to-employee tree, collecting every subordinate.

export const template = {
  category: 'SQL',
  pattern: 'Hierarchy walk with a recursive CTE',
  templateName: 'sql-recursive-hierarchy',
  title: 'CEO subordinate hierarchy',
  similarProblems: [
    { number: 1270, title: 'All People Report to the Given Manager', relation: 'similar_to', pattern: 'walk down the manager tree level by level' },
    { number: 177, title: 'Nth Highest Salary', relation: 'similar_to', pattern: 'rank rows inside an ordered set' },
  ],
  code: `WITH RECURSIVE chain AS (
    SELECT employee_id, manager_id, 1 AS depth
    FROM employees
    WHERE manager_id IS NULL
    UNION ALL
    SELECT e.employee_id, e.manager_id, c.depth + 1
    FROM employees e
    JOIN chain c ON e.manager_id = c.employee_id
)
SELECT employee_id, depth FROM chain ORDER BY depth, employee_id;
`,
  commonChanges: [
    { name: 'Root', text: 'Start the CTE at a different employee instead of the NULL manager.' },
    { name: 'Depth limit', text: 'Add a depth filter in the recursive step to stop after a set number of levels.' },
  ],
  patterns: [
    { name: 'Recursive frontier', text: 'Each level joins the previous level to find the next one.' },
  ],
};
