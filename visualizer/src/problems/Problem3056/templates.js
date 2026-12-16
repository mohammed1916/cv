// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// SQL teaching model: join each user to an age bucket, then share the send and open times within each bucket.

const SIMILAR = [
  { number: 1251, title: "Average Selling Price", relation: "similar_to", pattern: "join then aggregate per group" },
  { number: 1193, title: "Monthly Transactions I", relation: "similar_to", pattern: "group by a month key and sum with conditions" },
  { number: 1571, title: "Warehouse Manager", relation: "general_pattern", pattern: "join and sum per group" },
];

const CODE = `def snap_analysis(users, activities):
    j = activities.merge(users, on="user_id")
    j = j[j["activity_type"].isin(["send", "open"])]
    out = (j.groupby("age_bucket")
           .apply(lambda g: pd.Series({
               "send_share": (g["activity_type"] == "send").sum(),
               "open_share": (g["activity_type"] == "open").sum(),
           })))
    return out.reset_index()
`;

export const template = {
  category: "Database",
  pattern: "Join then conditional sum per group",
  templateName: "join-conditional-sum-sql",
  title: "Snaps analysis",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Buckets", text: "Change the age buckets when the boundaries differ." },
    { name: "Activity types", text: "Add another type when the statement includes it." },
    { name: "Share form", text: "Divide by the bucket total when a percentage is wanted." },
  ],
  patterns: [
    { name: "Join then group", text: "Users are attached before the bucket totals are made." },
    { name: "Conditional sum", text: "Each activity type is counted with its own condition." },
    { name: "Filter first", text: "Only the activity types in scope are kept." },
  ],
};
