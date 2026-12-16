// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count staff per department, keep the largest department or departments, then return their manager.

const SIMILAR = [
  { number: 184, title: 'Department Highest Salary', relation: 'variation_of', pattern: 'maximum per group, joined back' },
  { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'rank inside each group' },
  { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'count per group with a threshold' },
];

const CODE = `WITH counts AS (
  SELECT dept_id, COUNT(*) AS staff FROM Employees GROUP BY dept_id),
top AS (
  SELECT dept_id FROM counts WHERE staff = (SELECT MAX(staff) FROM counts))
SELECT e.manager_id FROM Employees e JOIN top t ON t.dept_id = e.dept_id
GROUP BY e.manager_id
`;

export const template = {
  category: 'Database',
  pattern: 'Count per group, keep the top groups, join',
  templateName: 'top-group-manager',
  title: 'Manager of the Largest Department',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Ties', text: 'Keep every department that matches the largest count.' },
    { name: 'Manager column', text: 'Return the manager named by the rule.' },
    { name: 'Empty table', text: 'No rows give an empty result.' },
  ],
  patterns: [
    { name: 'Count then top', text: 'Count per group, then keep the maximum.' },
    { name: 'Join back', text: 'The top groups are joined to their managers.' },
    { name: 'Distinct output', text: 'Group the managers to avoid repeats.' },
  ],
};
