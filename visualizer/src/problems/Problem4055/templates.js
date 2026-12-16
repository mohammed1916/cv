// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Pairwise scan',
  templateName: 'problem4055-main',
  title: 'Count Shadow Pairs II',
  similarProblems: [
    { number: 456, title: "132 Pattern", relation: "similar_to", pattern: "pair test that depends on the values between two positions" },
    { number: 496, title: "Next Greater Element I", relation: "similar_to", pattern: "find the next larger value to the right" },
  ],
  code: python,
  commonChanges: [
    { name: "Ceiling instead of blocker", text: "Here the middle values must stay strictly between the endpoints. Change the min tracking if the bound differs." },
    { name: "Faster scan", text: "Monotonic stacks and ordered sets avoid the quadratic scan when the array is long." },
    { name: "Direction", text: "Scan from the right to count pairs by their right end." },
  ],
  patterns: [
    { name: "Fix the left item", text: "For each i, walk forward and keep the smallest larger value seen, the ceiling." },
    { name: "Check the middle", text: "A later value counts when no larger value so far sits below it, so it is within the ceiling." },
    { name: "Update the ceiling", text: "After testing a larger value, lower the ceiling to the smaller of the two." },
  ],
};
