// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Keep the flagged row, and keep the only row for anyone who has just one.

const SIMILAR = [
  { number: 1068, title: 'Product Sales Analysis I', relation: 'similar_to', pattern: 'join and filter rows' },
  { number: 182, title: 'Duplicate Emails', relation: 'similar_to', pattern: 'group by and HAVING' },
  { number: 620, title: 'Not Boring Movies', relation: 'similar_to', pattern: 'filter by a condition on one column' },
];

const CODE = `SELECT employee_id, department_id
FROM Employee
WHERE primary_flag = 'Y'
   OR employee_id IN (
     SELECT employee_id FROM Employee
     GROUP BY employee_id HAVING COUNT(*) = 1)
`;

export const template = {
  category: 'Database',
  pattern: 'Flag filter with a single-department fallback',
  templateName: 'flag-or-single',
  title: 'Primary Department for Each Employee',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Rule', text: 'Change the flag value that marks the main row.' },
    { name: 'Single row', text: 'An employee with one row keeps it regardless of the flag.' },
    { name: 'Duplicates', text: 'Use DISTINCT only when the rule allows repeated rows.' },
  ],
  patterns: [
    { name: 'Two conditions', text: 'OR combines the explicit flag with a fallback rule.' },
    { name: 'Group count', text: 'HAVING finds employees with exactly one row.' },
    { name: 'Subquery filter', text: 'The inner query names the employees to keep.' },
  ],
};
