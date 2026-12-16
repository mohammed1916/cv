// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "DP",
  "pattern": "Ordered combination count",
  "templateName": "problem377-combination-sum-iv",
  "title": "Combination Sum IV",
  "similarProblems": [
    {
      "number": 322,
      "title": "Coin Change",
      "relation": "similar_to",
      "pattern": "unbounded DP over totals"
    },
    {
      "number": 518,
      "title": "Coin Change II",
      "relation": "variation_of",
      "pattern": "same table, but combinations instead of orderings"
    },
    {
      "number": 70,
      "title": "Climbing Stairs",
      "relation": "similar_to",
      "pattern": "ways to reach a total with fixed steps"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Order matters",
      "text": "Loop totals on the outside to count orderings; loop items on the outside to count combinations."
    },
    {
      "name": "Overflow",
      "text": "Cap or modulo the counts when the answer grows large."
    }
  ],
  "patterns": [
    {
      "name": "Totals outer, items inner",
      "text": "This loop order makes different orders count separately."
    },
    {
      "name": "Base case",
      "text": "dp[0] = 1 seeds every other count."
    }
  ]
};
