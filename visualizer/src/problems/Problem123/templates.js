// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 121, title: "Best Time to Buy and Sell Stock", relation: "similar_to", pattern: "one trade" },
  { number: 188, title: "Best Time to Buy and Sell Stock IV", relation: "similar_to", pattern: "at most k trades" },
  { number: 309, title: "Best Time to Buy and Sell Stock with Cooldown", relation: "similar_to", pattern: "state machine over days" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "State per trade stage",
  templateName: "stock-two-trades",
  title: "Best Time to Buy and Sell Stock III",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Trade count", text: "Use k pairs of buy and sell states for k trades." },
    { name: "Extra rule", text: "Add a state for a cooldown or subtract a fee when selling." },
  ],
  patterns: [
    { name: "Four running values", text: "Hold or sold after the first trade, hold or sold after the second." },
    { name: "Chain the stages", text: "Each stage starts from the profit of the one before it." },
  ],
};
