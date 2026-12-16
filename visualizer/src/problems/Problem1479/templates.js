// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template groups sales by weekday name and pivots the totals into one row per day.

const SIMILAR = [
  { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'group rows by a key and filter the totals' },
  { number: 1193, title: 'Monthly Transactions I', relation: 'similar_to', pattern: 'group by a derived period key' },
];

const CODE = `SELECT DAYNAME(order_date) AS day_name,
       SUM(amount) AS total
FROM Sales
GROUP BY DAYNAME(order_date)
ORDER BY FIELD(day_name, 'Monday', 'Tuesday', 'Wednesday',
               'Thursday', 'Friday', 'Saturday', 'Sunday');
`;

export const template = {
  category: 'Database',
  pattern: 'Group by a derived calendar key',
  templateName: 'group-by-weekday',
  title: 'Sales totals by day of the week',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Grouping key', text: 'Change the derived key to a month, year or quarter for other calendar summaries.' },
    { name: 'Missing days', text: 'Left join from a list of all days when a day with no sales must show as zero.' },
    { name: 'Ordering', text: 'Order by the required day sequence rather than the alphabetical name.' },
  ],
  patterns: [
    { name: 'Derive then group', text: 'Compute the weekday from the date, then aggregate on that value.' },
    { name: 'Sum per key', text: 'One aggregate per key gives one output row per group.' },
    { name: 'Fixed output order', text: 'A custom order list keeps the days in calendar order.' },
  ],
};
