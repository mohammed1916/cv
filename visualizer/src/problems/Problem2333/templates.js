// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1509, title: "Minimum Difference Between Largest and Smallest Value in Three Moves", relation: 'similar_to', pattern: "greedy with a limited budget" },
  { number: 1648, title: "Sell Diminishing-Valued Colored Balls", relation: 'similar_to', pattern: "reduce the largest values by levels" },
  { number: 1962, title: "Remove Stones to Minimize the Total", relation: 'similar_to', pattern: "reduce the largest items first" },
];

export const template = {
  category: "Greedy",
  pattern: "Level down the largest differences",
  templateName: "minimum-sum-of-squared-difference",
  title: "Minimum Sum of Squared Difference",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Separate budgets", text: "Combine both budgets because either list can absorb a change." },
    { name: "Sum of absolutes", text: "For absolute differences the same leveling applies." },
  ],
  patterns: [
    { name: "Differences", text: "Work on absolute differences of each pair." },
    { name: "Level down", text: "Reduce the largest differences together as far as the budget allows." },
  ],
};
