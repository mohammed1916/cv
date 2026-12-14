import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "best-time-to-buy-and-sell-stock-with-cooldown-ii",
  title: "Best Time to Buy and Sell Stock with Cooldown II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Best Time to Buy and Sell Stock with Cooldown II", text: "For each sale day, take the best buy that is still free after the cooldown, subtract the holding fee for that length, and keep the highest total." }],
};
