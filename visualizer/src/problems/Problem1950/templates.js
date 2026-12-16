// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find each element's reach with a stack and record the best per length.
import { python } from './algorithm';

const SIMILAR = [
  { number: 84, title: "Largest Rectangle in Histogram", relation: 'similar_to', pattern: "spread of each minimum by a stack" },
  { number: 239, title: "Sliding Window Maximum", relation: 'similar_to', pattern: "window extremes" },
];

export const template = {
  category: "Monotonic stack",
  pattern: "Spread of each minimum",
  templateName: "window-min-max-stack",
  title: "Best minimum for every window length",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Maximum of maximums", text: "Swap min for max and reverse the stack order." },
    { name: "One length", text: "Report only a single window size with a sliding window." },
  ],
  patterns: [
    { name: "Reach of a minimum", text: "Each element is the minimum over a known span." },
    { name: "Fill from longer", text: "Answers for shorter lengths are at least those for longer ones." },
  ],
};
