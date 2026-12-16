// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template ranks each student inside their department with a window function, then turns the rank into a percentage.

const SIMILAR = [
  { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'rank rows inside each department with a window' },
  { number: 1164, title: 'Product Price at a Given Date', relation: 'similar_to', pattern: 'window logic over a partition' },
];

const CODE = `SELECT student_id, department_id,
  CASE WHEN COUNT(*) OVER w = 1 THEN 0
       ELSE ROUND(100.0 * (RANK() OVER w - 1) / (COUNT(*) OVER w - 1), 2) END AS percentage
FROM Students
WINDOW w AS (PARTITION BY department_id ORDER BY mark DESC)
ORDER BY student_id`;

export const template = {
  category: 'Database',
  pattern: 'Rank inside a partition',
  templateName: 'sql-rank-percentage',
  title: 'Compute the rank as a percentage',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Single student', text: 'A department with one student gets 0 to avoid dividing by zero.' },
    { name: 'Ties', text: 'RANK gives tied marks the same rank, so tied students share a percentage.' },
    { name: 'Rounding', text: 'ROUND keeps two decimal places in the output.' },
  ],
  patterns: [
    { name: 'Partition by department', text: 'Each department has its own rank and count.' },
    { name: 'Rank to percent', text: 'Subtract one from the rank and divide by the count minus one.' },
    { name: 'Named window', text: 'A WINDOW clause reuses the same partition and order for every expression.' },
  ],
};
