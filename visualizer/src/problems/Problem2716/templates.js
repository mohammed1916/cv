// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1047, title: "Remove All Adjacent Duplicates In String", relation: "similar_to", pattern: "remove repeats with a stack" },
  { number: 316, title: "Remove Duplicate Letters", relation: "general_pattern", pattern: "keep one of each letter with a greedy stack" },
];

const CODE = "def minimize_length(s):\n    seen = set()\n    for ch in s:\n        seen.add(ch)     # each distinct letter survives once\n    return len(seen)\n";

export const template = {
  category: "String",
  pattern: "Remove duplicates with counts",
  templateName: "remove-duplicate-letters",
  title: "Minimize String Length",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Distinct letters", text: "Only one of each letter is needed." },
    { name: "Length", text: "The answer is the count of distinct letters." },
    { name: "Order", text: "The order does not change the count." },
  ],
  patterns: [
    { name: "Set of seen values", text: "A set keeps each value once." },
    { name: "Count the set", text: "The size is the answer." },
    { name: "Ignore order", text: "Only the count is asked." },
  ],
};
