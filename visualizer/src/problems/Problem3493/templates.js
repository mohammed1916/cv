// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 547, title: "Number of Provinces", relation: "similar_to", pattern: "union nodes into connected groups" },
  { number: 684, title: "Redundant Connection", relation: "general_pattern", pattern: "a union find detects a cycle" },
];

const CODE = "def count_properties(props, k):\n    parent = list(range(len(props)))\n    for i in range(len(props)):\n        for j in range(i + 1, len(props)):\n            if common(props[i], props[j]) >= k:\n                union(parent, i, j)\n    return len({find(parent, i) for i in range(len(props))})\n";

export const template = {
  category: "Union Find",
  pattern: "Count groups with a shared-property graph",
  templateName: "union-find-property-groups",
  title: "Properties Graph",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Common count", text: "Two items connect when they share at least k values." },
    { name: "Groups", text: "Connected items form one group." },
    { name: "Count", text: "The answer is the number of groups." },
  ],
  patterns: [
    { name: "Union find", text: "Merge connected items." },
    { name: "Shared-set test", text: "Count the common values." },
    { name: "Root count", text: "Count distinct roots." },
  ],
};
