// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Backtrack over which child receives each cookie, pruning any branch that cannot beat the best unfairness found so far.',
  templateName: 'fair-distribution-of-cookies',
  title: 'Fair Distribution of Cookies',
  similarProblems: [
    { number: 1723, title: "Find Minimum Time to Finish All Jobs", relation: "similar_to", pattern: "assign items to workers while minimizing the largest load" },
    { number: 698, title: "Partition to K Equal Sum Subsets", relation: "similar_to", pattern: "backtrack over which bucket gets each item" },
    { number: 473, title: "Matchsticks to Square", relation: "similar_to", pattern: "fill buckets with pruning" },
  ],
  code: python,
  commonChanges: [
    { name: "Sort descending", text: "Handle the largest bag first so impossible branches die earlier." },
    { name: "Skip equal loads", text: "Do not try a child whose current total equals an earlier child, because the result would be the same." },
  ],
  patterns: [
    { name: "Branch and bound", text: "Stop a branch when any child total is already at least the best answer." },
    { name: "Track totals", text: "Keep a running cookie total for each child while recursing." },
  ],
};
