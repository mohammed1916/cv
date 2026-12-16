// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1098, title: "Unpopular Books", relation: "general_pattern", pattern: "filter a window of dates before grouping" },
  { number: 1661, title: "Average Time of Process per Machine", relation: "general_pattern", pattern: "aggregate per key after a self join" },
];

const CODE = "SELECT DATE_FORMAT(d.day, '%Y-%m') AS month,\n       SUM(s.amount) AS total\nFROM Calendar AS d\nLEFT JOIN Sales AS s ON s.day = d.day\nGROUP BY month\nORDER BY month\n";

export const template = {
  category: "Database",
  pattern: "Monthly window aggregation",
  templateName: "monthly-window-sum",
  title: "Hopper Company Queries III",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Month key", text: "The date is cut to a year and month before grouping." },
    { name: "Calendar rows", text: "A calendar table keeps months with no sales." },
    { name: "Missing sales", text: "A missing sale adds nothing to the total." },
  ],
  patterns: [
    { name: "Bucket by time", text: "Turn exact dates into periods first." },
    { name: "Join to a calendar", text: "A complete calendar exposes gaps." },
    { name: "Aggregate last", text: "Sum after the bucket is decided." },
  ],
};
