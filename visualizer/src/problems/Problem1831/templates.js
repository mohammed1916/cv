// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// SQL teaching model: find each day's largest amount, then keep every row tied with it.

const SIMILAR = [
  { number: 185, title: "Department Top Three Salaries", relation: "similar_to", pattern: "rank rows inside each group" },
  { number: 184, title: "Department Highest Salary", relation: "similar_to", pattern: "largest value per group" },
  { number: 176, title: "Second Highest Salary", relation: "general_pattern", pattern: "pick one ranked value" },
];

const CODE = `def top_transactions_by_day(transactions):
    t = transactions.assign(calendar_day=pd.to_datetime(transactions["day"]).dt.date)
    best = t.groupby("calendar_day")["amount"].transform("max")
    top = t[t["amount"] == best]
    return top[["transaction_id", "calendar_day", "amount"]].sort_values(["calendar_day", "transaction_id"])
`;

export const template = {
  category: "Database",
  pattern: "Top row per group with ties",
  templateName: "top-per-group-ties-sql",
  title: "Keep the largest transaction of each day",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Ties", text: "Keep every row equal to the maximum; use a single pick when one row must win." },
    { name: "Group key", text: "Change the group column when the statement groups by another field." },
    { name: "Ordering", text: "Sort by the group key first, then by id." },
  ],
  patterns: [
    { name: "Max per group", text: "A window-style max is attached to each row before the filter." },
    { name: "Ties kept", text: "Equality with the group max keeps every tied row." },
    { name: "Normalise the date", text: "Convert timestamps to a calendar day before grouping." },
  ],
};
