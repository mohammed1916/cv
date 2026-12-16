// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1832, title: "Check if the Sentence Is Pangram", relation: "general_pattern", pattern: "scan a string and test one rule per character" },
  { number: 1108, title: "Defanging an IP Address", relation: "general_pattern", pattern: "read fields at fixed positions" },
];

const CODE = "def count_seniors(details):\n    count = 0\n    for d in details:\n        age = int(d[11:13])     # fixed slot for the age\n        if age > 60:\n            count += 1\n    return count\n";

export const template = {
  category: "String",
  pattern: "Read fixed positions and count by rule",
  templateName: "fixed-position-count",
  title: "Number of Senior Citizens",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Fixed slot", text: "The age sits at a known position in each record." },
    { name: "Threshold", text: "Only ages strictly above the limit count." },
    { name: "Total", text: "The answer is the number of matches." },
  ],
  patterns: [
    { name: "Slice and convert", text: "Pull out a substring, then read it as a number." },
    { name: "Single pass", text: "One loop checks every record." },
    { name: "Strict comparison", text: "Boundary values need the right operator." },
  ],
};
