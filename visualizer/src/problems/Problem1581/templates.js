// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1264, title: "Page Recommendations", relation: "general_pattern", pattern: "join two tables and filter on the joined side" },
  { number: 1393, title: "Capital Gain/Loss", relation: "general_pattern", pattern: "group rows and sum per key" },
];

const CODE = "SELECT v.customer_id, COUNT(*) AS count_no_trans\nFROM Visits AS v\nLEFT JOIN Transactions AS t ON t.visit_id = v.visit_id\nWHERE t.transaction_id IS NULL\nGROUP BY v.customer_id\nORDER BY count_no_trans DESC, customer_id\n";

export const template = {
  category: "Database",
  pattern: "Anti join with a count",
  templateName: "anti-join-no-match",
  title: "Customer Who Visited but Did Not Make Any Transactions",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Missing match", text: "A visit with no transaction shows up as NULL on the right." },
    { name: "Count visits", text: "Each unmatched visit adds one to its customer." },
    { name: "Sort", text: "Rank the customers by count, then by id." },
  ],
  patterns: [
    { name: "Anti join", text: "Keep the left rows that have no partner." },
    { name: "Filter after join", text: "The IS NULL test runs after the join, not inside it." },
    { name: "Group last", text: "Aggregate after the rows are chosen." },
  ],
};
