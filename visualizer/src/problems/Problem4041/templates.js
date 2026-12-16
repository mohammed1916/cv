// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: minimum operations to a subset sum. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 416, title: "Partition Equal Subset Sum", relation: "similar_to", pattern: "subset sums table" },
  { number: 322, title: "Coin Change", relation: "similar_to", pattern: "minimum count to reach a sum" },
];

const CODE = "from collections import deque\nINF = float(\"inf\")\ndef reach_costs(x, target):\n    bound = 2 * max(target, x)\n    dist = {x: 0}\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Minimum operations to a subset sum",
  templateName: "subset-sum-operations",
  title: "Minimum Operations to Form Subset Sum II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Subset sum", text: "A subset must reach the target sum." },
    { name: "Operation", text: "Each operation changes a value." },
    { name: "Minimum", text: "The answer is the fewest operations." },
  ],
  patterns: [
    { name: "Sum table", text: "Track the minimum operations per sum." },
    { name: "Reverse update", text: "Update sums so each value is used once." },
  ],
};
