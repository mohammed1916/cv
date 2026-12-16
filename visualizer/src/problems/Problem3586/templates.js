// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1693, title: "Daily Leads and Partners", relation: "general_pattern", pattern: "join two tables on a key" },
  { number: 1141, title: "User Activity for the Past 30 Days I", relation: "general_pattern", pattern: "filter rows by a status and count" },
];

const CODE = "SELECT p.patient_id, p.name\nFROM Patients AS p\nJOIN Tests AS t ON t.patient_id = p.patient_id\nWHERE t.result = 'Recovered'\nGROUP BY p.patient_id, p.name\nORDER BY p.patient_id\n";

export const template = {
  category: "SQL",
  pattern: "Join patients to their recovered status",
  templateName: "join-recovered-status",
  title: "Find COVID Recovery Patients",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Join", text: "A patient matches a recovered test." },
    { name: "Filter", text: "Only recovered results count." },
    { name: "Distinct", text: "Each patient is listed once." },
  ],
  patterns: [
    { name: "Join then filter", text: "Match tables, then keep rows." },
    { name: "Group to dedupe", text: "Group by the key to remove repeats." },
    { name: "Order output", text: "Sort by the key." },
  ],
};
