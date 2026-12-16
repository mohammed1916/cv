// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 416, title: "Partition Equal Subset Sum", relation: "similar_to", pattern: "a 0/1 subset DP over totals" },
  { number: 494, title: "Target Sum", relation: "general_pattern", pattern: "count subsets that reach a target" },
];

const CODE = "def max_profit(present, future, budget):\n    dp = [0] * (budget + 1)\n    for cost, sell in zip(present, future):\n        gain = sell - cost\n        for b in range(budget, cost - 1, -1):\n            dp[b] = max(dp[b], dp[b - cost] + gain)\n    return dp[budget]\n";

export const template = {
  category: "Knapsack",
  pattern: "Budgeted 0/1 selection",
  templateName: "knapsack-budget-profit",
  title: "Maximum Profit From Trading Stocks",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Gain", text: "Each stock earns future minus present, so a bad trade is skipped." },
    { name: "Budget", text: "The purchase cost uses the budget as capacity." },
    { name: "Use once", text: "Each stock can be bought at most once." },
  ],
  patterns: [
    { name: "0/1 choice", text: "Each item is taken or left out." },
    { name: "Downward scan", text: "Reverse order keeps the item from being used twice." },
    { name: "Capacity table", text: "The table stores the best value per budget." },
  ],
};
