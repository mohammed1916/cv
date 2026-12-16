// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 76, title: "Minimum Window Substring", relation: "general_pattern", pattern: "span of a letter group" },
  { number: 438, title: "Find All Anagrams in a String", relation: "general_pattern", pattern: "counts within a window" },
];

const CODE = "def select_special(s, k):\n    first, last = {}, {}\n    for i, ch in enumerate(s):\n        first.setdefault(ch, i)\n        last[ch] = i\n    spans = sorted(((first[c], last[c]) for c in first))\n    chosen = 0\n    end = -1\n    for a, b in spans:\n        if a > end and b - a + 1 <= len(s):\n            chosen += 1\n            end = b\n    return chosen >= k\n";

export const template = {
  category: "String",
  pattern: "Disjoint blocks with letter spans",
  templateName: "disjoint-span-blocks",
  title: "Select K Disjoint Special Substrings",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Span", text: "Each letter has a first and last position." },
    { name: "Disjoint", text: "Chosen spans cannot overlap." },
    { name: "Count", text: "The answer counts disjoint spans." },
  ],
  patterns: [
    { name: "Span per letter", text: "Record first and last positions." },
    { name: "Greedy by end", text: "Pick spans that end early." },
    { name: "Overlap check", text: "Compare with the last chosen end." },
  ],
};
