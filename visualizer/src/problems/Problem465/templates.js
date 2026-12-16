// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Backtracking",
  "pattern": "Net balances",
  "templateName": "problem465-optimal-account-balancing",
  "title": "Optimal Account Balancing",
  "similarProblems": [
    {
      "number": 698,
      "title": "Partition to K Equal Sum Subsets",
      "relation": "similar_to",
      "pattern": "bitmask or backtracking partition"
    },
    {
      "number": 1723,
      "title": "Find Minimum Time to Finish All Jobs",
      "relation": "similar_to",
      "pattern": "assign items to minimise a count"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Pruning",
      "text": "Skip repeated balances at the same level to cut branches."
    },
    {
      "name": "Bitmask DP",
      "text": "Use the maximum number of zero-sum groups instead of backtracking."
    }
  ],
  "patterns": [
    {
      "name": "Net balances only",
      "text": "Only each net amount matters, not the original transactions."
    },
    {
      "name": "Settle one person at a time",
      "text": "Fix the first non-zero balance and try the opposite ones."
    }
  ]
};
