// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: first and last per group. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 180, title: "Consecutive Numbers", relation: "similar_to", pattern: "compare neighbours within a group" },
  { number: 262, title: "Trips and Users", relation: "similar_to", pattern: "filter then group by the same day" },
  { number: 1204, title: "Last Person to Fit in the Bus", relation: "similar_to", pattern: "order by time and take the last row" },
];

const CODE = "def first_last_same_day(calls):\n    legs = pd.concat([\n        calls.rename(columns={\"caller_id\": \"user_id\", \"recipient_id\": \"other_id\"}),\n        calls.rename(columns={\"recipient_id\": \"user_id\", \"caller_id\": \"other_id\"}),\n    ])\n    legs[\"call_day\"] = legs[\"call_time\"].str[:10]\n    legs = legs.sort_values([\"user_id\", \"call_day\", \"call_time\"])\n    ends = legs.groupby([\"user_id\", \"call_day\"])[\"other_id\"].agg(first_other=\"first\", last_other=\"last\")\n    same = ends[ends[\"first_other\"] == ends[\"last_other\"]]\n    return [{\"user_id\": u} for u in sorted(same.index.get_level_values(\"user_id\").unique())]\n";

export const template = {
  category: "Database",
  pattern: "First and last per group",
  templateName: "first-last-per-group",
  title: "First and Last Call On the Same Day",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Both people", text: "A call counts for the caller and the recipient." },
    { name: "Same day", text: "Each day is judged separately." },
    { name: "Same partner", text: "The first and last partner must be the same person." },
  ],
  patterns: [
    { name: "Two rows per call", text: "Duplicate calls so each person sees them." },
    { name: "Sort within group", text: "Order each user's calls by time before picking ends." },
    { name: "Compare ends", text: "Keep the user when first and last partners match." },
  ],
};
