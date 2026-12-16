// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// SQL teaching model: compute a percentage per row and keep rows strictly under the cutoff.

const SIMILAR = [
  { number: 1532, title: "The Most Recent Three Orders", relation: "general_pattern", pattern: "rank rows inside each group" },
  { number: 1667, title: "Fix Names in a Table", relation: "general_pattern", pattern: "reshape one text column" },
  { number: 175, title: "Combine Two Tables", relation: "general_pattern", pattern: "filter after a join" },
];

const CODE = `def low_quality_problems(problems):
    total = problems["likes"] + problems["dislikes"]
    keep = problems[total > 0].copy()
    keep["pct"] = keep["likes"] * 100 / (keep["likes"] + keep["dislikes"])
    keep = keep[keep["pct"] < 60]
    return keep[["problem_id"]].sort_values("problem_id")
`;

export const template = {
  category: "Database",
  pattern: "Ratio filter per group",
  templateName: "ratio-filter-sql",
  title: "Problems with a like percentage below a threshold",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Threshold", text: "Change the cutoff and whether it is strict or inclusive." },
    { name: "Zero totals", text: "Drop rows with no votes before dividing." },
    { name: "Output", text: "Return other columns when the statement asks for them." },
  ],
  patterns: [
    { name: "Divide last", text: "Multiply before dividing to keep percentages accurate." },
    { name: "Guard the divisor", text: "Rows with a zero total are removed before the division." },
    { name: "Sort by id", text: "The output order follows the key the statement names." },
  ],
};
