// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = "from math import comb\n\n\ndef distribute_candies(n, limit):\n    total = 0\n    for i in range(4):\n        m = n - i * (limit + 1)\n        if m >= 0:\n            total += (-1) ** i * comb(3, i) * comb(m + 2, 2)\n    return total\n";

export const template = {
  category: "Math",
  pattern: "Count by stars and bars",
  templateName: "stars-and-bars-count",
  title: "Distribute Candies Among Children II",
  similarProblems: [
    { number: 2928, title: "Distribute Candies Among Children I", relation: "variation_of", pattern: "smaller version with direct enumeration" },
    { number: 2927, title: "Distribute Candies Among Children III", relation: "variation_of", pattern: "same task with the largest limits" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Limit each child", text: "Each child gets at most a fixed number of candies." },
    { name: "Split count", text: "The answer counts ways to split the total into parts." },
    { name: "Zero", text: "Zero candies is a single valid way." },
  ],
  patterns: [
    { name: "Count with inclusion", text: "Subtract arrangements that break the limit." },
    { name: "Combination formula", text: "Count with small combinations." },
    { name: "Stars and bars", text: "All splits of n into three nonnegative parts is C(n + 2, 2)." },
  ],
};
