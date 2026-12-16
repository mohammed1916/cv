// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 323, title: "Number of Connected Components in an Undirected Graph", relation: "similar_to", pattern: "union nodes that share a link" },
  { number: 952, title: "Largest Component Size by Common Factor", relation: "similar_to", pattern: "connect values that share a factor" },
];

const CODE = "def count_components(nums, threshold):\n    parent = list(range(threshold + 1))\n    for x in range(1, threshold + 1):\n        for m in range(2 * x, threshold + 1, x):\n            if lcm(x, m) <= threshold:\n                union(parent, x, m)\n    return len({find(parent, x) for x in nums})\n";

export const template = {
  category: "Union Find",
  pattern: "Connect by shared factors",
  templateName: "union-find-shared-factor",
  title: "Count Connected Components in LCM Graph",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "LCM link", text: "Two values connect when their LCM is within the limit." },
    { name: "Components", text: "Connected values form one group." },
    { name: "Count", text: "The answer is the number of groups." },
  ],
  patterns: [
    { name: "Union find", text: "Join connected values." },
    { name: "Multiples", text: "Only multiples need checking." },
    { name: "Root count", text: "Count distinct roots." },
  ],
};
