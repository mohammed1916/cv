// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1833, title: "Maximum Ice Cream Bars", relation: "general_pattern", pattern: "greedy by cost order until the budget ends" },
  { number: 322, title: "Coin Change", relation: "general_pattern", pattern: "compare choices by value per unit" },
];

const CODE = "def max_price(items, capacity):\n    items = sorted(items, key=lambda p: p[1] / p[0], reverse=True)\n    total = 0.0\n    for price, weight in items:\n        take = min(weight, capacity)\n        total += price * take / weight\n        capacity -= take\n        if capacity == 0:\n            break\n    return total\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy by price per unit",
  templateName: "greedy-ratio-fill",
  title: "Maximum Price to Fill a Bag",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Price per unit", text: "Items are ranked by value per unit." },
    { name: "Partial items", text: "A partly used item still adds its share." },
    { name: "Capacity", text: "The bag stops when it is full." },
  ],
  patterns: [
    { name: "Fractional greedy", text: "The best ratio goes first." },
    { name: "Sort once", text: "One sort fixes the order." },
    { name: "Stop when full", text: "Once the bag is full no more is taken." },
  ],
};
