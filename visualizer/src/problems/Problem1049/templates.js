// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Knapsack",
  pattern: "Reachable subset sums",
  templateName: "problem1049-reachable-subset-sums",
  title: "Last stone weight II",
  similarProblems: [
    { number: 416, title: "Partition Equal Subset Sum", relation: 'similar_to', pattern: "subset sums to half the total" },
    { number: 494, title: "Target Sum", relation: 'similar_to', pattern: "count or reach a target with signs" },
  ],
  code: python,
  commonChanges: [
    { name: "Target sum", text: "The best target is the largest reachable sum not above half the total." },
    { name: "Counting version", text: "Replace the boolean table with counts to count the ways." },
  ],
  patterns: [
    { name: "Subset sum table", text: "A boolean array over sums marks which totals are reachable." },
    { name: "Split in two", text: "Minimizing the difference of two groups equals total minus twice the smaller group." },
  ],
};
