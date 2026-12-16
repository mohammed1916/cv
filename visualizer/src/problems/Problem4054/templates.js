// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Pairwise scan',
  templateName: 'approach-pairwise-scan',
  title: 'Count Shadow Pairs I',
  similarProblems: [
    { number: 739, title: "Daily Temperatures", relation: "similar_to", pattern: "look ahead until a blocking value appears" },
    { number: 456, title: "132 Pattern", relation: "similar_to", pattern: "pair test that depends on values in between" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Stack version", text: "A monotonic stack can find the next blocker for every item in one pass instead of the nested scan." },
    { name: "Strict or not", text: "Here a blocker lower than the left value stops the pair. Change the comparison for non-strict rules." },
    { name: "Direction", text: "Scan from the right to count pairs by their right end instead." },
  ],
  patterns: [
    { name: "Fix the left item", text: "For each i, walk forward and track the smallest value seen so far as the blocker." },
    { name: "Early stop", text: "Once a blocker is lower than nums[i], no later item can pair with it, so break." },
    { name: "Count the pair", text: "A later value counts if it is larger than nums[i] and nothing in between blocked it." },
  ],
};
