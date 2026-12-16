// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def maximum_bags_full(capacity, rocks, additional_rocks):\n    need = sorted(c - r for c, r in zip(capacity, rocks))\n    left = additional_rocks\n    full = 0\n    for amount in need:\n        if amount > left:\n            break\n        left -= amount\n        full += 1\n    return full\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy + Sorting",
  templateName: "maximum-bags-with-full-capacity-of-rocks",
  title: "Maximum Bags With Full Capacity of Rocks",
  similarProblems: [
    { number: 455, title: "Assign Cookies", relation: "similar_to", pattern: "sort needs and serve the cheapest first" },
    { number: 1833, title: "Maximum Ice Cream Bars", relation: "similar_to", pattern: "sort costs and take as many as the budget allows" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Unlimited rocks", text: "If rocks are unlimited the answer is the bag count, since every bag can be filled." },
    { name: "Cost per bag", text: "If filling a bag has a cost, sort by that cost instead of the missing amount." },
  ],
  patterns: [
    { name: "Missing amount", text: "The need of a bag is capacity minus rocks, so sort by that value." },
    { name: "Spend greedily", text: "Fill bags in that order and stop when the rocks run out." },
  ],
};
