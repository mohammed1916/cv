// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// SQL teaching model: group the reporting rows by manager, then count and average them.

const SIMILAR = [
  { number: 570, title: "Managers with at Least 5 Direct Reports", relation: "similar_to", pattern: "group by manager and count the reports" },
  { number: 1378, title: "Replace Employee ID With The Unique Identifier", relation: "general_pattern", pattern: "join a lookup table to the main table" },
  { number: 184, title: "Department Highest Salary", relation: "general_pattern", pattern: "group, then aggregate per key" },
];

const CODE = `def reports_summary(employees):
    managers = employees[employees["reports_to"].notna()]
    out = (managers.groupby("reports_to")
           .agg(reports_count=("employee_id", "count"),
                average_age=("age", "mean"))
           .reset_index()
           .rename(columns={"reports_to": "employee_id"}))
    out["average_age"] = out["average_age"].round()
    return out.sort_values("employee_id")
`;

export const template = {
  category: "Database",
  pattern: "Group, count and average per manager",
  templateName: "group-count-average-sql",
  title: "Count direct reports and average age per manager",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Rounding rule", text: "Change the rounding when the statement asks for a different rule." },
    { name: "Filter", text: "Add a where clause before grouping to keep only some rows." },
    { name: "Join", text: "Join the manager's own record when the name must be shown." },
  ],
  patterns: [
    { name: "Group key", text: "The grouping key is the manager column, so each manager becomes one row." },
    { name: "Aggregate per group", text: "Counts and averages are computed inside each group." },
    { name: "Sort the output", text: "Sort by the key when the statement asks for an order." },
  ],
};
