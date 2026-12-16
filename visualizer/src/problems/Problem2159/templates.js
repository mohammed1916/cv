// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def order_two_columns(data):\n    first = data[\"first_col\"].sort_values(ascending=True).reset_index(drop=True)\n    second = data[\"second_col\"].sort_values(ascending=False).reset_index(drop=True)\n    return pd.DataFrame({\"first_col\": first, \"second_col\": second})";

export const template = {
  category: "Database",
  pattern: "Sort each column alone, pair by position",
  templateName: "order-two-columns-independently",
  title: "Order Two Columns Independently",
  similarProblems: [
    { number: 178, title: "Rank Scores", relation: "similar_to", pattern: "ranking with window functions over an ordered column" },
    { number: 177, title: "Nth Highest Salary", relation: "similar_to", pattern: "pick rows by their position in an ordering" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Number the rows", text: "Give each column its own row number over its own sort order, then join the two numbered lists on that number." },
    { name: "Ties", text: "If duplicate values exist, row numbers (not ranks) keep every row paired exactly once." },
  ],
  patterns: [
    { name: "Independent sorts", text: "The two columns never sort together; each one is ordered alone and re-attached by position." },
    { name: "Join on position", text: "The join key is the row number, so both lists must have the same length." },
  ],
};
