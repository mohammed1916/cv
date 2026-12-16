// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 8, title: "String to Integer (atoi)", relation: "general_pattern", pattern: "read a string by a fixed rule" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "compute a value per item and keep the best" },
];

const CODE = "def max_value(strs):\n    best = 0\n    for s in strs:\n        if s.isdigit():\n            value = int(s)\n        else:\n            value = len(s)\n        best = max(best, value)\n    return best\n";

export const template = {
  category: "String",
  pattern: "Value of each string by rule",
  templateName: "string-value-rule",
  title: "Maximum Value of a String in an Array",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Digits", text: "A digit string counts as its number." },
    { name: "Letters", text: "Other strings count as their length." },
    { name: "Maximum", text: "The answer is the largest value." },
  ],
  patterns: [
    { name: "Per-item value", text: "Each string gets its own score." },
    { name: "Running maximum", text: "Track the best score so far." },
    { name: "One pass", text: "Each string is checked once." },
  ],
};
