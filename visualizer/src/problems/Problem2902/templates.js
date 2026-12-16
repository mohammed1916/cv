import { python as SOLUTION } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Array',
  pattern: 'Grouped knapsack over distinct values',
  templateName: 'approach-grouped-knapsack-over-distinct-values',
  title: 'Count of Sub-Multisets With Bounded Sum',
  similarProblems: [
    { number: 416, title: "Partition Equal Subset Sum", relation: "similar_to", pattern: "subset-sum DP over amounts" },
    { number: 518, title: "Coin Change II", relation: "similar_to", pattern: "count ways to reach a total with repeated items" },
    { number: 494, title: "Target Sum", relation: "similar_to", pattern: "count selections reaching a total" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Unbounded copies", text: "If each value may be used without limit, use the classic coin-change DP without the sliding subtraction." },
    { name: "Exact sum", text: "For exactly one total, return dp[total] instead of summing a range." },
  ],
  patterns: [
    { name: "Bounded knapsack", text: "Use dp[s] = dp[s] + dp[s - v] - dp[s - (c+1) v] to cap copies of v at c." },
    { name: "Zeros", text: "Zeros multiply the count by (zero count + 1) because each can be chosen any number of times up to the count." },
  ],
};
