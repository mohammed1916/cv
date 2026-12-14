// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def maximum_bags_full(capacity, rocks, additional_rocks):\n    need = sorted(c - r for c, r in zip(capacity, rocks))\n    left = additional_rocks\n    full = 0\n    for amount in need:\n        if amount > left:\n            break\n        left -= amount\n        full += 1\n    return full\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy + Sorting",
  templateName: "maximum-bags-with-full-capacity-of-rocks",
  title: "Maximum Bags With Full Capacity of Rocks",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Sort bags by how many rocks they still need and fill the cheapest ones first." }],
};
