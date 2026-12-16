// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = `-- every salesperson is kept; those with no sales get a total of zero
SELECT sp.salesperson_id, sp.name, COALESCE(SUM(s.price), 0) AS total
FROM salesperson AS sp
LEFT JOIN customer AS c ON c.salesperson_id = sp.salesperson_id
LEFT JOIN sales AS s ON s.customer_id = c.customer_id
GROUP BY sp.salesperson_id, sp.name;
`;

export const template = {
  category: 'Database',
  pattern: "Left joins with a zero default",
  templateName: 'left-join-zero-default',
  title: 'Total sales influence for every salesperson',
  similarProblems: [
    { number: 577, title: "Employee Bonus", relation: "similar_to", pattern: "left join keeps rows with no match" },
    { number: 1581, title: "Customer Who Visited but Did Not Make Any Transactions", relation: "similar_to", pattern: "find rows with no related entry" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Default zero", text: "Wrap the total in a null-to-zero function so empty salespeople show zero." },
    { name: "Distinct customers", text: "Join through the customer table so each sale is counted once per customer link." },
  ],
  patterns: [
    { name: "Left join chain", text: "Start from salespeople and left join customers and then sales." },
    { name: "Sum with default", text: "Sum the amounts per salesperson and replace a null total with zero." },
  ],
};
