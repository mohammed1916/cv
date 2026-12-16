// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 176, title: "Second Highest Salary", relation: "general_pattern", pattern: "pick a ranked value within a table" },
  { number: 180, title: "Consecutive Numbers", relation: "general_pattern", pattern: "compare rows to a neighbour" },
];

const CODE = "SELECT s.employee_id, s.salary\nFROM Salaries AS s\nJOIN (\n  SELECT employee_id, MAX(salary) AS top\n  FROM Salaries\n  GROUP BY employee_id\n) AS m\n  ON m.employee_id = s.employee_id AND m.top = s.salary\nORDER BY employee_id\n";

export const template = {
  category: "SQL",
  pattern: "Latest row per group with ties",
  templateName: "latest-row-group-ties",
  title: "Find Latest Salaries",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Top per group", text: "The largest salary is found for each employee." },
    { name: "Ties", text: "Rows with the top value are all kept." },
    { name: "Sort", text: "Output is sorted by employee." },
  ],
  patterns: [
    { name: "Max then join", text: "Find the group max, then match back to rows." },
    { name: "Keep ties", text: "An equality join keeps every top row." },
    { name: "Derived table", text: "A subquery names the intermediate result." },
  ],
};
