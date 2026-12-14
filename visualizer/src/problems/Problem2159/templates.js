// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def order_two_columns(data):\n    first = data[\"first_col\"].sort_values(ascending=True).reset_index(drop=True)\n    second = data[\"second_col\"].sort_values(ascending=False).reset_index(drop=True)\n    return pd.DataFrame({\"first_col\": first, \"second_col\": second})";

export const template = {
  category: "Database",
  pattern: "Database",
  templateName: "order-two-columns-independently",
  title: "Order Two Columns Independently",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "SQL walkthrough with invented sample tables. Sort one column ascending and the other descending, then pair them by position." }],
};
