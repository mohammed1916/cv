// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 121, title: "Best Time to Buy and Sell Stock", relation: "similar_to", pattern: "only one trade allowed" },
  { number: 123, title: "Best Time to Buy and Sell Stock III", relation: "similar_to", pattern: "at most two trades" },
  { number: 714, title: "Best Time to Buy and Sell Stock with Transaction Fee", relation: "similar_to", pattern: "add a fee to each trade" },
];

export const template = {
  category: "Greedy",
  pattern: "Sum of positive gaps",
  templateName: "stock-sum-rises",
  title: "Best Time to Buy and Sell Stock II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Trade limit", text: "A limit on trades turns the greedy sum into a state table." },
    { name: "Fee or cooldown", text: "Add a state for holding or resting to handle a fee or cooldown." },
  ],
  patterns: [
    { name: "Local gains", text: "The sum of positive differences equals the best total profit." },
    { name: "No overlap needed", text: "Buying and selling the same day nets zero." },
  ],
};
