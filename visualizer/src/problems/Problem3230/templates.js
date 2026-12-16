-- Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
-- The template is a join with conditional counts per group, one row per customer.

export const template = {
  category: 'SQL',
  pattern: 'Group and count by condition',
  templateName: 'sql-conditional-count',
  title: 'Customer purchasing behavior analysis',
  similarProblems: [
    { number: 176, title: 'Second Highest Salary', relation: 'similar_to', pattern: 'rank values inside a grouped or ordered set' },
    { number: 586, title: 'Customer Placing the Largest Number of Orders', relation: 'similar_to', pattern: 'count orders per customer and pick the top group' },
  ],
  code: `SELECT customer_id,
       COUNT(*) AS purchases,
       SUM(CASE WHEN amount >= 100 THEN 1 ELSE 0 END) AS large_purchases
FROM purchases
GROUP BY customer_id
HAVING COUNT(*) >= 2
ORDER BY customer_id;
`,
  commonChanges: [
    { name: 'Threshold', text: 'Change the condition inside the CASE; the grouping stays the same.' },
    { name: 'Group key', text: 'Group by a different column when the report is per product or per day.' },
  ],
  patterns: [
    { name: 'Conditional aggregate', text: 'Put the test inside SUM or COUNT to count rows per group in one pass.' },
  ],
};
