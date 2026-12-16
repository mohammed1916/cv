// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 2625, title: "Flatten Deeply Nested Array", relation: "general_pattern", pattern: "walk nested values and collect results" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "a map from a key to stored items" },
];

const CODE = "Array.prototype.groupBy = function (fn) {\n  const out = {};\n  for (const item of this) {\n    const key = fn(item);\n    (out[key] ??= []).push(item);\n  }\n  return out;\n};\n";

export const template = {
  category: "JavaScript",
  pattern: "Group items by a computed key",
  templateName: "group-by-key",
  title: "Group By",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Key", text: "The key function gives each group name." },
    { name: "Order", text: "Items keep their original order inside a group." },
    { name: "Empty", text: "An empty input gives an empty object." },
  ],
  patterns: [
    { name: "Map to groups", text: "Each item goes to one group." },
    { name: "Lazy creation", text: "A group is created on first use." },
    { name: "Single pass", text: "One loop builds every group." },
  ],
};
