const SIMILAR = [
  { number: 1142, title: "User Activity for the Past 30 Days II", relation: "similar_to", pattern: "group by user then compare consecutive dates" },
  { number: 180, title: "Consecutive Numbers", relation: "similar_to", pattern: "compare each row with the next row using ordering" },
  { number: 601, title: "Human Traffic of Stadium", relation: "similar_to", pattern: "pick out consecutive runs with a window" },
];

const CODE = "SELECT user_id, MAX(window_days) AS biggest_window\nFROM (\n  SELECT user_id,\n         DATEDIFF(COALESCE(LEAD(visit_date) OVER (PARTITION BY user_id ORDER BY visit_date), END_DATE), visit_date) AS window_days\n  FROM UserVisits\n) t\nGROUP BY user_id\nORDER BY user_id;\n";

export const template = {
  category: "Database",
  pattern: "Gap between consecutive visits",
  templateName: "visit-gap-window",
  title: "Biggest window between visits",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "End date", text: "The last window runs to the fixed end date." },
    { name: "Single visit", text: "One visit still gives a window to the end date." },
    { name: "Same day", text: "Two visits on one day give a zero-day window." },
  ],
  patterns: [
    { name: "Lead the next date", text: "Look one row ahead inside each user." },
    { name: "Group then max", text: "Aggregate the windows per user." },
    { name: "Partition by user", text: "Keep users separate in the window function." },
  ],
};
