// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic programming",
  pattern: "Two-budget knapsack",
  templateName: "two-budget-knapsack",
  title: "Ones and Zeroes",
  similarProblems: [
    { number: 416, title: "Partition Equal Subset Sum", relation: 'similar_to', pattern: "two-budget knapsack" },
    { number: 518, title: "Coin Change II", relation: 'similar_to', pattern: "two-budget knapsack" },
  ],
  code: python,
  commonChanges: [
    { name: "Budget dimensions", text: "Each extra limit adds one more table dimension and one more loop bound." },
    { name: "Item value", text: "Count strings for the answer, or sum a weight to turn it into a value knapsack." },
  ],
  patterns: [
    { name: "Reverse iteration", text: "Loop budgets downward so one string is never counted twice." },
    { name: "Cost per item", text: "Each string costs a zero count and a one count against two budgets." },
  ],
};
