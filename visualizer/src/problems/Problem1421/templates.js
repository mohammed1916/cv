// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1581, title: "Customer Who Visited but Did Not Make Any Transactions", relation: "similar_to", pattern: "left or anti join to keep rows with no match" },
  { number: 1280, title: "Students and Examinations", relation: "similar_to", pattern: "cross join the keys, then left join the counts" },
];

const CODE = "SELECT q.id, q.year, COALESCE(n.npv, 0) AS npv\nFROM Queries AS q\nLEFT JOIN NPV AS n\n  ON n.id = q.id AND n.year = q.year\n";

export const template = {
  category: "Database",
  pattern: "Left join with a default",
  templateName: "left-join-default-zero",
  title: "NPV Queries",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Match key", text: "Join on every column that identifies a row, here id and year." },
    { name: "Missing value", text: "Replace NULL with a default only after the join." },
    { name: "Row count", text: "A left join keeps every query row, so the output has as many rows as the query list." },
  ],
  patterns: [
    { name: "Keep the left side", text: "The outer table decides the rows; the other table only adds values." },
    { name: "Duplicate keys", text: "If the lookup table can repeat a key, aggregate it first or the join multiplies rows." },
    { name: "Filter placement", text: "Filters on the right table belong in the ON clause, or they remove the kept rows." },
  ],
};
