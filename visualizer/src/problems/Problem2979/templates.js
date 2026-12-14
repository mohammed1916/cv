// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def most_expensive_unbuyable(a, b):\n    limit = a * b\n    reach = [False] * (limit + 1)\n    reach[0] = True\n    largest = 0\n    for x in range(1, limit + 1):\n        if (x >= a and reach[x - a]) or (x >= b and reach[x - b]):\n            reach[x] = True\n        else:\n            largest = x\n    return largest\n";

export const template = {
  category: "Math",
  pattern: "Math + Number Theory",
  templateName: "most-expensive-item-that-can-not-be-bought",
  title: "Most Expensive Item That Can Not Be Bought",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "With two distinct prime coin values, find the largest price that no mix of the coins can pay. A marking table shows every payable price." }],
};
