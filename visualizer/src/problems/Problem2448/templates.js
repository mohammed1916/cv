// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def min_cost_to_make_equal(nums, cost):\n    pairs = sorted(zip(nums, cost))\n    total = sum(cost)\n    running = 0\n    for value, c in pairs:\n        running += c\n        if 2 * running >= total:\n            target = value\n            break\n    return sum(c * abs(x - target) for x, c in pairs)\n";

export const template = {
  category: "Greedy",
  pattern: "Median target with weighted cost",
  templateName: "median-weighted-cost",
  title: "Minimum Cost to Make Array Equal",
  similarProblems: [
    { number: 462, title: "Minimum Moves to Equal Array Elements II", relation: "similar_to", pattern: "median minimizes absolute distance" },
    { number: 296, title: "Best Meeting Point", relation: "similar_to", pattern: "median of coordinates" },
    { number: 2602, title: "Minimum Operations to Make All Array Elements Equal", relation: "similar_to", pattern: "prefix sums for sorted costs" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Weighted median", text: "The target is the value where cumulative weight first reaches half." },
    { name: "Check candidates", text: "Evaluate cost at the median or the neighbours." },
  ],
  patterns: [
    { name: "Sort by value", text: "Sort pairs by value." },
    { name: "Half the weight", text: "Stop at half the total cost." },
  ],
};
