// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 72, title: "Edit Distance", relation: "general_pattern", pattern: "count edits between two strings" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "test each candidate against a stored set" },
];

const CODE = "def two_edits(queries, dictionary):\n    out = []\n    for q in queries:\n        for d in dictionary:\n            diff = sum(a != b for a, b in zip(q, d))\n            if diff <= 2:           # same length, so only substitutions count\n                out.append(q)\n                break\n    return out\n";

export const template = {
  category: "Brute Force",
  pattern: "Compare each word with a bounded edit check",
  templateName: "bounded-edit-compare",
  title: "Words Within Two Edits of Dictionary",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Same length", text: "Words of the same length differ only by substitutions." },
    { name: "Early stop", text: "One match is enough for a query." },
    { name: "Keep order", text: "Output follows the query order." },
  ],
  patterns: [
    { name: "Bounded count", text: "Stop counting once the limit is passed." },
    { name: "Scan each pair", text: "The small limits make brute force fine." },
    { name: "Filter queries", text: "Keep the queries that pass." },
  ],
};
