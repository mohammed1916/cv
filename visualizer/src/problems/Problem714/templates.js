// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: hold and free states.
import { python } from './algorithm'

const SIMILAR = [
  { number: 122, title: "Best Time to Buy and Sell Stock II", relation: 'similar_to', pattern: "same hold and free states idea" },
  { number: 309, title: "Best Time to Buy and Sell Stock with Cooldown", relation: 'similar_to', pattern: "same hold and free states idea" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Hold and free states",
  templateName: "stock-state-machine",
  title: "Best Time to Buy and Sell Stock with Transaction Fee",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Fee timing", text: "Charge the fee on the buy or on the sell, the result is the same." },
    { name: "Cooldown", text: "Add a waiting state between selling and buying again." },
  ],
  patterns: [
    { name: "Two states", text: "Track the best profit when holding a share and when holding none." },
    { name: "Greedy transitions", text: "Each day choose between staying and switching state." },
  ],
};
