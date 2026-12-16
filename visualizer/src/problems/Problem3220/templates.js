// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// SQL teaching model: for each date, split the amounts by parity with a conditional sum and replace a missing category with zero.

const SIMILAR = [
  { number: 1193, title: "Monthly Transactions I", relation: "similar_to", pattern: "sum by a period with conditions" },
  { number: 1251, title: "Average Selling Price", relation: "similar_to", pattern: "join then aggregate per group" },
  { number: 1204, title: "Last Person to Fit in the Bus", relation: "general_pattern", pattern: "conditional running totals" },
];

const CODE = `def odd_even(transactions):
    t = transactions.copy()
    t["odd"] = t["amount"].where(t["amount"] % 2 == 1, 0)
    t["even"] = t["amount"].where(t["amount"] % 2 == 0, 0)
    out = t.groupby("date")[["odd", "even"]].sum().reset_index()
    return out.fillna(0)
`;

export const template = {
  category: "Database",
  pattern: "Conditional sums per group",
  templateName: "conditional-sum-per-day-sql",
  title: "Odd and even transactions",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Split rule", text: "Split by another rule than parity." },
    { name: "Missing values", text: "Use a different fill when zero is not right." },
    { name: "Date form", text: "Group by month instead of day when asked." },
  ],
  patterns: [
    { name: "Conditional sum", text: "Each row contributes to one of two totals." },
    { name: "Zero fill", text: "Missing categories are shown as zero." },
    { name: "Group by date", text: "Totals are made per date." },
  ],
};
