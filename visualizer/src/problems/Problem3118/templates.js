// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// SQL teaching model: total the November Friday purchases of Premium and VIP members for each week, showing zero where a week has none.

const SIMILAR = [
  { number: 1321, title: "Restaurant Growth", relation: "similar_to", pattern: "rolling totals per period" },
  { number: 1193, title: "Monthly Transactions I", relation: "similar_to", pattern: "sum by a period key" },
  { number: 1277, title: "Count Square Submatrices with All Ones", relation: "general_pattern", pattern: "a fill rule for empty cells" },
];

const CODE = `def friday_weeks(purchases, members):
    p = purchases.merge(members, on="member_id")
    p = p[(p["day_name"] == "Friday") & p["tier"].isin(["Premium", "VIP"])]
    p = p[p["month"] == "2023-11"]
    totals = p.groupby("week")["amount"].sum()
    weeks = range(1, 6)
    return pd.Series([totals.get(w, 0) for w in weeks], index=weeks)
`;

export const template = {
  category: "Database",
  pattern: "Weekly totals with zero fill",
  templateName: "weekly-totals-zero-fill-sql",
  title: "Friday purchase totals by week",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Tiers", text: "Change the tier list when more tiers count." },
    { name: "Weeks", text: "Change the week range for another month." },
    { name: "Fill value", text: "Use another fill value when a week is empty." },
  ],
  patterns: [
    { name: "Filter then group", text: "Only matching purchases reach the weekly totals." },
    { name: "Fill missing weeks", text: "Weeks with no purchase still appear with zero." },
    { name: "Join the tier", text: "Members are attached before the filter." },
  ],
};
