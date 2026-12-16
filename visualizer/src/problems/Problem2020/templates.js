// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 175, title: "Combine Two Tables", relation: "similar_to", pattern: "left join to keep every row from the first table" },
  { number: 1581, title: "Customer Who Visited but Did Not Make Any Transactions", relation: "similar_to", pattern: "filter the rows with no match" },
];

const CODE = "SELECT COUNT(*) AS accounts_count\nFROM Account AS a\nWHERE NOT EXISTS (\n  SELECT 1 FROM Streams AS s\n  WHERE s.account_id = a.account_id AND s.stream_date LIKE '2021%'\n)\n";

export const template = {
  category: "Database",
  pattern: "Left join with a null check",
  templateName: "left-join-null-check",
  title: "Number of Accounts That Did Not Stream",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Year filter", text: "Only streams in the target year count." },
    { name: "Empty years", text: "An account with no stream in the year counts as not streamed." },
    { name: "Single number", text: "The output is one count." },
  ],
  patterns: [
    { name: "Existence test", text: "Use NOT EXISTS to find rows with no partner." },
    { name: "Filter before counting", text: "The year condition is inside the subquery." },
    { name: "Count the survivors", text: "Only the kept accounts are counted." },
  ],
};
