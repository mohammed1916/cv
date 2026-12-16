// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1141, title: "User Activity for the Past 30 Days I", relation: "similar_to", pattern: "group by a date column and count distinct values" },
  { number: 1693, title: "Daily Leads and Partners", relation: "similar_to", pattern: "group by two columns at once" },
];

const CODE = "SELECT sell_date,\n       COUNT(DISTINCT product) AS num_sold,\n       GROUP_CONCAT(DISTINCT product ORDER BY product) AS products\nFROM Activities\nGROUP BY sell_date\nORDER BY sell_date\n";

export const template = {
  category: "Database",
  pattern: "Group by date and product",
  templateName: "group-by-date-list",
  title: "Group Sold Products By The Date",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Grouping key", text: "Group by the date so each date becomes one output row." },
    { name: "Distinct values", text: "Count and list each product once per date." },
    { name: "Sort order", text: "Order the groups and the names inside each group." },
  ],
  patterns: [
    { name: "Group then collapse", text: "Each group turns many rows into one summary row." },
    { name: "Distinct inside aggregate", text: "Repeated values inside a group are removed before counting or joining." },
    { name: "Stable output", text: "An explicit ORDER BY makes the result predictable." },
  ],
};
