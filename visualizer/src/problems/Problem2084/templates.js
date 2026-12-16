// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1581, title: "Customer Who Visited but Did Not Make Any Transactions", relation: "general_pattern", pattern: "filter rows based on a key group" },
  { number: 1393, title: "Capital Gain/Loss", relation: "general_pattern", pattern: "group rows then aggregate per key" },
];

const CODE = "DELETE FROM Orders\nWHERE order_type = 1\n  AND customer_id IN (\n    SELECT customer_id FROM Orders\n    WHERE order_type = 0\n    GROUP BY customer_id\n  )\n";

export const template = {
  category: "Database",
  pattern: "Conditional removal by group",
  templateName: "conditional-group-removal",
  title: "Drop Type 1 Orders for Customers With Type 0 Orders",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Group test", text: "A customer is removed only if it has a type 0 order." },
    { name: "Which rows go", text: "Only type 1 orders are deleted." },
    { name: "Order of checks", text: "The group is decided before deleting." },
  ],
  patterns: [
    { name: "Subquery as a set", text: "The subquery lists the customers to act on." },
    { name: "Delete with a filter", text: "The filter names the rows to delete." },
    { name: "Decide then act", text: "Compute the group first, then change rows." },
  ],
};
