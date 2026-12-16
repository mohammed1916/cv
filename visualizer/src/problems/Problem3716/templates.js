// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: customers with a risk rule. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1398, title: "Customers Who Bought Products A and B but Not C", relation: "similar_to", pattern: "filter customers by rules" },
  { number: 1174, title: "Immediate Food Delivery II", relation: "similar_to", pattern: "per-customer checks" },
];

const CODE = "import pandas as pd\n\ndef churn_risk_customers(subscription_events):\n    events = subscription_events.copy()\n    events[\"event_date\"] = pd.to_datetime(events[\"event_date\"])\n    newest_first = events.sort_values([\"user_id\", \"event_date\", \"event_id\"], ascending=[True, False, False])\n    latest = newest_first.drop_duplicates(subset=\"user_id\", keep=\"first\")\n    history = events.groupby(\"user_id\").agg(\n        historical_max=(\"monthly_amount\", \"max\"),\n        first_event_date=(\"event_date\", \"min\"),\n        last_event_date=(\"event_date\", \"max\"),\n        has_downgrade=(\"event_type\", lambda s: (s == \"downgrade\").any()),\n    ).reset_index()\n    merged = latest.merge(history, on=\"user_id\")\n    merged[\"days_as_subscriber\"] = (merged[\"last_event_date\"] - merged[\"first_event_date\"]).dt.days\n    keep = (\n        (merged[\"event_type\"] != \"cancel\")\n        & merged[\"has_downgrade\"]\n        & (2 * merged[\"monthly_amount\"] < merged[\"historical_max\"])\n        & (merged[\"days_as_subscriber\"] >= 60)\n    )\n    result = merged.loc[keep, [\"user_id\", \"plan_name\", \"monthly_amount\", \"historical_max\", \"days_as_subscriber\"]]\n    result = result.rename(columns={\"plan_name\": \"current_plan\", \"monthly_amount\": \"current_monthly_amount\"})\n    result = result.sort_values([\"days_as_subscriber\", \"user_id\"], ascending=[False, True])\n    return result\n";

export const template = {
  category: "Database",
  pattern: "Customers with a risk rule",
  templateName: "churn-risk-rule",
  title: "Find Churn Risk Customers",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Risk", text: "A customer is at risk when recent activity drops." },
    { name: "Window", text: "A recent window is compared with an older one." },
    { name: "Output", text: "Rows are sorted by risk." },
  ],
  patterns: [
    { name: "Aggregate per customer", text: "Sum activity per customer and window." },
    { name: "Apply the rule", text: "Keep customers that meet the rule." },
  ],
};
