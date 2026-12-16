// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1141, title: "User Activity for the Past 30 Days I", relation: "general_pattern", pattern: "group by a period and count" },
  { number: 1693, title: "Daily Leads and Partners", relation: "general_pattern", pattern: "group by two keys at once" },
];

const CODE = "SELECT city, hour, COUNT(*) AS calls\nFROM Calls\nGROUP BY city, hour\nQUALIFY RANK() OVER (PARTITION BY city ORDER BY calls DESC, hour) = 1\n";

export const template = {
  category: "SQL",
  pattern: "Group by city and pick the peak hour",
  templateName: "group-peak-hour",
  title: "Find Peak Calling Hours for Each City",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Peak", text: "The peak is the hour with the most calls in a city." },
    { name: "Tie", text: "A tie keeps the earlier hour." },
    { name: "Per city", text: "Each city gets its own peak." },
  ],
  patterns: [
    { name: "Count per group", text: "Group, then count the rows in each group." },
    { name: "Rank within group", text: "A window ranks groups from the top." },
    { name: "Stable tie-break", text: "An explicit order picks the winner." },
  ],
};
