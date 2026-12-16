// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 134, title: "Gas Station", relation: "general_pattern", pattern: "a greedy walk that tracks a running balance" },
  { number: 857, title: "Minimum Cost to Hire K Workers", relation: "general_pattern", pattern: "greedy by ratio with a heap" },
];

const CODE = "def min_cost(logs, k):\n    logs.sort()\n    total = 0\n    for log in logs[:k]:\n        total += log_cost(log)\n    return total\n";

export const template = {
  category: "Greedy",
  pattern: "Cheapest cut by a bit rule",
  templateName: "greedy-bit-cost",
  title: "Find Minimum Log Transportation Cost",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Choice", text: "Each log has a cost." },
    { name: "Order", text: "Sorted order finds the cheapest." },
    { name: "Total", text: "The answer is the total cost." },
  ],
  patterns: [
    { name: "Greedy", text: "Take the cheapest first." },
    { name: "Sort once", text: "One sort fixes the order." },
    { name: "Sum the picks", text: "Add the chosen costs." },
  ],
};
