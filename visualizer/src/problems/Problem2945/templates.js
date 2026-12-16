import { meta } from './meta';
import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 1425, title: "Constrained Subsequence Sum", relation: "similar_to", pattern: "DP over positions with a monotonic queue" },
    { number: 1696, title: "Jump Game VI", relation: "similar_to", pattern: "DP with a sliding window maximum" },
  ],
  code: python,
  commonChanges: [
    { name: "Count of pieces", text: "Track the maximum number of pieces ending at each index." },
    { name: "Strictly increasing", text: "If sums must strictly rise, change the comparison in the queue." },
  ],
  patterns: [
    { name: "Prefix sums", text: "Use prefix sums so a piece sum is a subtraction." },
    { name: "Monotone queue", text: "Keep candidates in a queue ordered by prefix + last-piece sum to find the best previous cut quickly." },
  ],
};
