// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: prefix ratio counting. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1358, title: "Number of Substrings Containing All Three Characters", relation: "similar_to", pattern: "counts of letters over a window" },
  { number: 560, title: "Subarray Sum Equals K", relation: "similar_to", pattern: "prefix counts in a hash map" },
  { number: 1248, title: "Count Number of Nice Subarrays", relation: "similar_to", pattern: "prefix counts with a target" },
];

const CODE = "${PY.join('\\n')}\\n\n";

export const template = {
  category: "Hash Table",
  pattern: "Prefix ratio counting",
  templateName: "prefix-ratio-counting",
  title: "Number of Substrings With Fixed Ratio",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Ratio", text: "A substring is valid when its counts meet the ratio." },
    { name: "Shift", text: "Prefix values convert the ratio to one key." },
    { name: "Zero counts", text: "Empty counts are treated as a special key." },
  ],
  patterns: [
    { name: "Prefix key", text: "Store a running key per prefix." },
    { name: "Count matches", text: "Count prior prefixes with the same key." },
  ],
};
