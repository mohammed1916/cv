// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1141, title: "User Activity for the Past 30 Days I", relation: "general_pattern", pattern: "count distinct users per period" },
  { number: 1693, title: "Daily Leads and Partners", relation: "general_pattern", pattern: "count distinct pairs per group" },
];

const CODE = "SELECT COUNT(DISTINCT v.user_id) AS count\nFROM Viewers AS v\nJOIN Streamers AS s\n  ON s.user_id = v.user_id\n";

export const template = {
  category: "SQL",
  pattern: "Distinct users who changed role",
  templateName: "distinct-role-change",
  title: "Viewers Turned Streamers",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Two tables", text: "A viewer must also appear as a streamer." },
    { name: "Distinct", text: "Each user counts once." },
    { name: "Count", text: "The answer is one number." },
  ],
  patterns: [
    { name: "Join then count", text: "Match the two tables, then count distinct keys." },
    { name: "Distinct guard", text: "Repeats are removed before counting." },
    { name: "Single output", text: "One aggregate row is returned." },
  ],
};
