// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: group then filter by first order. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1174, title: "Immediate Food Delivery II", relation: "variation_of", pattern: "first order per customer" },
  { number: 1193, title: "Monthly Transactions I", relation: "similar_to", pattern: "group rows then count" },
];

const CODE = "def immediate_percentage(delivery):\n    totals = {}\n    immediate = {}\n    for row in delivery:\n        day = row[\"order_date\"]\n        totals[day] = totals.get(day, 0) + 1\n        if row[\"order_date\"] == row[\"customer_pref_delivery_date\"]:\n            immediate[day] = immediate.get(day, 0) + 1\n    out = []\n    for day in sorted(totals):\n        pct = round(100 * immediate.get(day, 0) / totals[day], 2)\n        out.append({\"order_date\": day, \"immediate_percentage\": pct})\n    return out\n";

export const template = {
  category: "Database",
  pattern: "Group then filter by first order",
  templateName: "group-first-order",
  title: "Immediate Food Delivery III",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "First order", text: "The first order for each customer is compared on its date." },
    { name: "Immediate", text: "An order is immediate when the preferred date equals the order date." },
    { name: "Share", text: "The result is the share of customers with immediate first orders." },
  ],
  patterns: [
    { name: "Group by customer", text: "Find the first order per customer." },
    { name: "Count matches", text: "Count the immediate first orders." },
  ],
};
