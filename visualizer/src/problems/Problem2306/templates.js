// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "check a complement in a set" },
  { number: 49, title: "Group Anagrams", relation: "general_pattern", pattern: "group items by a key" },
];

const CODE = "def count_names(ideas):\n    groups = defaultdict(set)\n    for word in ideas:\n        groups[word[0]].add(word[1:])\n    total = 0\n    for a in groups:\n        for b in groups:\n            if a != b:\n                total += len(groups[a] - groups[b]) * len(groups[b] - groups[a])\n    return total\n";

export const template = {
  category: "Hash Set",
  pattern: "Swap first letters with set membership",
  templateName: "first-letter-set-swap",
  title: "Naming a Company",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Swap rule", text: "Only the first letters are exchanged." },
    { name: "Valid pair", text: "Both new words must be new ideas." },
    { name: "Order", text: "Pairs are ordered, so each direction is counted." },
  ],
  patterns: [
    { name: "Group by first letter", text: "Words that share a first letter are grouped." },
    { name: "Set difference", text: "Suffix sets show which swaps are new." },
    { name: "Count pairs", text: "Multiply the valid counts per pair of groups." },
  ],
};
