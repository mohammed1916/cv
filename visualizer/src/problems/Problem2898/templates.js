// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Group the days by price minus index; days in one group form a linear run, so the largest group total is the answer.

const SIMILAR = [
  { number: 2006, title: "Count Number of Pairs With Absolute Difference K", relation: "general_pattern", pattern: "group by a difference" },
  { number: 560, title: "Subarray Sum Equals K", relation: "general_pattern", pattern: "prefix values as keys" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "a hash map keyed by a computed value" },
];

const CODE = `def max_linear_score(prices):
    groups = {}
    for i, p in enumerate(prices):
        key = p - i
        groups[key] = groups.get(key, 0) + p
    return max(groups.values())
`;

export const template = {
  category: "Hash Table",
  pattern: "Group by a shifted key",
  templateName: "shifted-key-group-sum",
  title: "Maximum linear stock score",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Key", text: "Use price plus index when the run goes the other way." },
    { name: "Count", text: "Count the group size when the score is a length." },
    { name: "Empty input", text: "Return zero for an empty list." },
  ],
  patterns: [
    { name: "Shifted key", text: "Days with the same price minus index form one linear run." },
    { name: "Sum per key", text: "Each group's total is kept in a hash map." },
    { name: "Max over groups", text: "The best group is the answer." },
  ],
};
