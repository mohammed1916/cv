// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 185, title: "Department Top Three Salaries", relation: "similar_to", pattern: "rank rows within a group" },
  { number: 178, title: "Rank Scores", relation: "general_pattern", pattern: "a ranking window over one column" },
];

const CODE = "SELECT user_id, percentile_rank\nFROM (\n  SELECT user_id, PERCENT_RANK() OVER (ORDER BY fraud_score) AS percentile_rank\n  FROM Scores\n) AS r\nWHERE percentile_rank >= 0.9\n";

export const template = {
  category: "SQL",
  pattern: "Top percent with ranking",
  templateName: "top-percent-rank",
  title: "Top Percentile Fraud",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Percentile", text: "Each row gets a position between zero and one." },
    { name: "Threshold", text: "Only the top band is returned." },
    { name: "Order", text: "Rows are sorted by the score." },
  ],
  patterns: [
    { name: "Window rank", text: "A window function ranks each row." },
    { name: "Derived table", text: "A subquery holds the rank." },
    { name: "Filter after rank", text: "The threshold is applied to the rank." },
  ],
};
