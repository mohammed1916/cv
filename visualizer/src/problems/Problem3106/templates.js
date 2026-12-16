// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1202, title: "Smallest String With Swaps", relation: "similar_to", pattern: "pick the smallest letter that is allowed" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "check a candidate against a constraint" },
];

const CODE = "def smallest_string(s, k):\n    out = []\n    for ch in s:\n        for c in 'abcdefghijklmnopqrstuvwxyz':\n            cost = min(abs(ord(c) - ord(ch)), 26 - abs(ord(c) - ord(ch)))\n            if cost <= k:\n                out.append(c)\n                k -= cost\n                break\n    return ''.join(out)\n";

export const template = {
  category: "Greedy",
  pattern: "Lexicographic greedy under a distance rule",
  templateName: "lex-greedy-distance",
  title: "Lexicographically Smallest String After Operations With Constraint",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Budget", text: "Each change uses part of a fixed budget." },
    { name: "Smallest letter", text: "Pick the smallest letter the budget allows." },
    { name: "Cyclic distance", text: "Letters wrap around the alphabet." },
  ],
  patterns: [
    { name: "Greedy left to right", text: "Fix the earliest letter first." },
    { name: "Budget spent", text: "Subtract the cost of each choice." },
    { name: "Stop early", text: "Once a letter is chosen the search for it ends." },
  ],
};
