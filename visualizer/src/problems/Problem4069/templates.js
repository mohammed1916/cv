import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "best-time-to-buy-and-sell-stock-with-cooldown-ii",
  title: "Best Time to Buy and Sell Stock with Cooldown II",
  similarProblems: [
    { number: 309, title: "Best Time to Buy and Sell Stock with Cooldown", relation: "variation_of", pattern: "a cooldown between a sale and the next buy" },
    { number: 714, title: "Best Time to Buy and Sell Stock with Transaction Fee", relation: "similar_to", pattern: "a per-trade cost subtracted from profit" },
    { number: 188, title: "Best Time to Buy and Sell Stock IV", relation: "similar_to", pattern: "dynamic programming over trades" },
  ],
  code: python,
  commonChanges: [
    { name: "Cooldown length", text: "Here the cooldown is a variable, so the earliest free sale index is j - cooldown - 1." },
    { name: "Holding fee", text: "Each held day has a cost, so profit subtracts costs[j - i]." },
    { name: "Faster loop", text: "The inner loop makes this quadratic; a data structure over the free sales could speed it up when costs allow." },
  ],
  patterns: [
    { name: "Sale day table", text: "f[j] is the best profit of a trade chain that ends with a sale on day j." },
    { name: "Free earlier profit", text: "G[j] is the best profit that is available to buy on day j, after cooldown." },
    { name: "Take zero", text: "Return 0 if every chain loses money." },
  ],
};
