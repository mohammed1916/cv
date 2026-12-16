import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "maximum-valid-pair-sum",
  title: "Maximum Valid Pair Sum",
  similarProblems: [
    { number: 121, title: "Best Time to Buy and Sell Stock", relation: "similar_to", pattern: "carry the best earlier value while the right end moves forward" },
    { number: 1014, title: "Best Sightseeing Pair", relation: "similar_to", pattern: "pair sum with a prefix best that stays valid for the right end" },
  ],
  code: python,
  commonChanges: [
    { name: "Minimum instead of maximum", text: "To minimise the pair sum, track the smallest allowed earlier value instead." },
    { name: "Gap rule", text: "The gap k decides which earlier index becomes allowed at each step. A different rule changes only that index." },
    { name: "Difference, not sum", text: "For a difference such as nums[j] - nums[i], subtract the prefix best instead of adding it." },
  ],
  patterns: [
    { name: "Prefix best", text: "Each time the right end moves, the index k steps behind becomes allowed; update the best earlier value with it." },
    { name: "One pass", text: "Every right end is paired once with the best allowed earlier value, so the scan is linear." },
    { name: "Too short", text: "If the array has no pair at least k apart, there is no answer, so handle that before the loop." },
  ],
};
