// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 121, title: "Best Time to Buy and Sell Stock", relation: "similar_to", pattern: "track the best buy so far" },
  { number: 122, title: "Best Time to Buy and Sell Stock II", relation: "similar_to", pattern: "a state for holding or not holding" },
];

const CODE = "def max_profit(prices, k):\n    buy = [float('-inf')] * (k + 1)\n    sell = [0] * (k + 1)\n    for p in prices:\n        for t in range(1, k + 1):\n            buy[t] = max(buy[t], sell[t - 1] - p)\n            sell[t] = max(sell[t], buy[t] + p)\n    return max(sell)\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Stock trades with a state machine",
  templateName: "stock-state-dp",
  title: "Best Time to Buy and Sell Stock V",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Trades", text: "A trade is a buy then a sell." },
    { name: "Limit", text: "At most k trades are allowed." },
    { name: "Profit", text: "The answer is the best final profit." },
  ],
  patterns: [
    { name: "State table", text: "Track holding and not holding." },
    { name: "Count of trades", text: "Each trade is one step." },
    { name: "Best state", text: "Take the maximum." },
  ],
};
