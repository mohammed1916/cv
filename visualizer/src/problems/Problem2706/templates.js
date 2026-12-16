// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Buy exactly two chocolates at the smallest total price, then keep the leftover money if it is not negative.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "find a pair with a target sum" },
  { number: 1463, title: "Cherry Pickup II", relation: "general_pattern", pattern: "greedy choices from a fixed set" },
  { number: 2535, title: "Difference Between Element Sum and Digit Sum of an Array", relation: "general_pattern", pattern: "a single scan to compare totals" },
];

const CODE = `def buy_two(prices, money):
    a, b = sorted(prices)[:2]
    left = money - (a + b)
    return left if left >= 0 else money
`;

export const template = {
  category: "Greedy",
  pattern: "Two cheapest items with a budget check",
  templateName: "two-cheapest-budget",
  title: "Buy two chocolates",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Count", text: "Change the number of items bought." },
    { name: "Budget rule", text: "Return a different value when the leftover is negative." },
    { name: "Scan only", text: "Use a single scan to find the two smallest without sorting." },
  ],
  patterns: [
    { name: "Two smallest", text: "The cheapest pair is the two smallest prices." },
    { name: "Budget check", text: "A purchase is valid only when the money covers it." },
    { name: "Single answer", text: "The result is one number, found in one step." },
  ],
};
