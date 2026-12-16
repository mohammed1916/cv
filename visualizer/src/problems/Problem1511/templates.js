// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts orders per customer per month and keeps the customers whose count meets the minimum in both months.

const SIMILAR = [
  { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'group by key and filter with HAVING' },
  { number: 1193, title: 'Monthly Transactions I', relation: 'similar_to', pattern: 'group by a month key' },
];

const CODE = `SELECT customer_id, name
FROM (
    SELECT o.customer_id, c.name,
           SUM(CASE WHEN DATE_FORMAT(o.order_date, '%Y-%m') = '2020-06' THEN o.quantity ELSE 0 END) AS june,
           SUM(CASE WHEN DATE_FORMAT(o.order_date, '%Y-%m') = '2020-07' THEN o.quantity ELSE 0 END) AS july
    FROM Orders AS o
    JOIN Customers AS c ON c.customer_id = o.customer_id
    GROUP BY o.customer_id, c.name
) AS monthly
WHERE june >= 100 AND july >= 100;
`;

export const template = {
  category: 'Database',
  pattern: 'Conditional sums per period',
  templateName: 'conditional-monthly-sum',
  title: 'Customers who meet a monthly quantity in each month',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Number of periods', text: 'Add one conditional sum per period and one test per period.' },
    { name: 'Threshold', text: 'Change the minimum quantity in the WHERE test.' },
    { name: 'Counting', text: 'Use COUNT with a condition instead of SUM when the question counts events.' },
  ],
  patterns: [
    { name: 'Pivot with CASE', text: 'Each period becomes a column by summing only the matching rows.' },
    { name: 'Filter the pivot', text: 'Test the pivoted columns in an outer query.' },
    { name: 'Group by the entity', text: 'The group key is the customer, so every output row is one customer.' },
  ],
};
