// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// SQL teaching model: number each user's purchases by date, then keep users whose third purchase beats the first two.

const SIMILAR = [
  { number: 185, title: "Department Top Three Salaries", relation: "similar_to", pattern: "rank rows inside each group" },
  { number: 1174, title: "Immediate Food Delivery II", relation: "general_pattern", pattern: "compare a row with the first row per group" },
  { number: 180, title: "Consecutive Numbers", relation: "general_pattern", pattern: "compare rows with their neighbours" },
];

const CODE = `def third_transaction(purchases):
    p = purchases.sort_values(["user_id", "purchase_date"]).copy()
    p["n"] = p.groupby("user_id").cumcount() + 1
    first_two = p[p["n"] <= 2].groupby("user_id")["amount"].max()
    third = p[p["n"] == 3].set_index("user_id")["amount"]
    keep = third[third > first_two.reindex(third.index)]
    return keep.reset_index()[["user_id"]]
`;

export const template = {
  category: "Database",
  pattern: "Rank rows per user then filter",
  templateName: "rank-then-filter-sql",
  title: "Find the third transaction",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Rank count", text: "Change the number of earlier rows that are compared." },
    { name: "Comparison", text: "Use the sum or the minimum of earlier rows when asked." },
    { name: "Ties", text: "Use the earliest date when two purchases share a day." },
  ],
  patterns: [
    { name: "Row number per group", text: "A running count gives each purchase its order." },
    { name: "Compare with earlier", text: "The third row is checked against the earlier rows." },
    { name: "Keep the users", text: "Only users who pass the test stay." },
  ],
};
