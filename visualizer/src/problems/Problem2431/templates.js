// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def max_tastiness(price, tastiness, max_amount, max_coupons):\n    table = [[0] * (max_amount + 1) for _ in range(max_coupons + 1)]\n    for p, t in zip(price, tastiness):\n        half = p // 2\n        new = [row[:] for row in table]\n        for c in range(max_coupons + 1):\n            for a in range(max_amount + 1):\n                if a >= p:\n                    new[c][a] = max(new[c][a], table[c][a - p] + t)\n                if c >= 1 and a >= half:\n                    new[c][a] = max(new[c][a], table[c - 1][a - half] + t)\n        table = new\n    return table[max_coupons][max_amount]\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Knapsack with a pair limit",
  templateName: "knapsack-pair-limit",
  title: "Maximize Total Tastiness of Purchased Fruits",
  similarProblems: [
    { number: 474, title: "Ones and Zeroes", relation: "similar_to", pattern: "knapsack with two limits" },
    { number: 416, title: "Partition Equal Subset Sum", relation: "similar_to", pattern: "0/1 knapsack" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Coupon limit", text: "The coupon count adds a second dimension to the table." },
    { name: "Space", text: "Iterate the money loop downward so each fruit is used once." },
  ],
  patterns: [
    { name: "Three choices", text: "Skip the fruit, buy at full price, or buy with a coupon." },
    { name: "Two-axis table", text: "State is money spent and coupons used." },
  ],
};
