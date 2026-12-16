// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: swap or keep.
import { python } from './algorithm'

const SIMILAR = [
  { number: 714, title: "Best Time to Buy and Sell Stock with Transaction Fee", relation: 'similar_to', pattern: "same swap or keep idea" },
  { number: 926, title: "Flip String to Monotone Increasing", relation: 'similar_to', pattern: "same swap or keep idea" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Swap or keep",
  templateName: "two-state-swap-dp",
  title: "Minimum Swaps To Make Sequences Increasing",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Rolling states", text: "Only the previous swap and keep costs matter." },
    { name: "Conditions", text: "Check both the straight and crossed order." },
  ],
  patterns: [
    { name: "Two states", text: "Keep or swap at each index." },
    { name: "Transitions", text: "Same choice or the opposite choice as before." },
  ],
};
