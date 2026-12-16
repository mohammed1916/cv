// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 28, title: "Find the Index of the First Occurrence in a String", relation: "similar_to", pattern: "match a pattern using a failure table" },
  { number: 1392, title: "Longest Happy Prefix", relation: "similar_to", pattern: "longest prefix that is also a suffix" },
];

const CODE = "def min_time(word):\n    # strip repeated prefixes; the cost is the step where a prefix returns\n    n = len(word)\n    fail = prefix_function(word)     # longest border lengths\n    k = fail[-1]\n    steps = 1\n    while n - k > 0:\n        steps += 1\n        k = fail[k - 1] if k else 0\n    return steps\n";

export const template = {
  category: "String Matching",
  pattern: "Border of a prefix",
  templateName: "prefix-border-match",
  title: "Minimum Time to Revert Word to Initial State II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Repeat", text: "A repeated prefix returns the word to its start state." },
    { name: "Step", text: "Each step removes three letters from the front and adds three to the back." },
    { name: "Border", text: "The longest border tells how much overlaps." },
  ],
  patterns: [
    { name: "Prefix function", text: "A table records the longest repeated border." },
    { name: "Overlap count", text: "Overlap lets a shift reuse letters." },
    { name: "Linear time", text: "One pass builds the table." },
  ],
};
