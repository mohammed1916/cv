// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Two deques for window extremes.
import { python } from './algorithm';

const SIMILAR = [
  { number: 239, title: "Sliding Window Maximum", relation: 'similar_to', pattern: "a deque holding the window maximum" },
  { number: 862, title: "Shortest Subarray with Sum at Least K", relation: 'similar_to', pattern: "a monotonic queue over a sliding range" },
];

export const template = {
  category: "Monotonic queue",
  pattern: "Two deques for window extremes",
  templateName: "two-deque-window",
  title: "Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different bound", text: "Replace the spread test with another test on the extremes." },
    { name: "Shortest window", text: "Shrink as far as the test allows to find the shortest slice." },
  ],
  patterns: [
    { name: "Max and min queues", text: "One queue keeps the largest and one the smallest." },
    { name: "Shrink on violation", text: "Advance the left end only when the window breaks the rule." },
  ],
};
