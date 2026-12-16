// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 134, title: "Gas Station", relation: 'similar_to', pattern: "track fuel along a route" },
  { number: 1642, title: "Furthest Building You Can Reach", relation: 'similar_to', pattern: "retroactive choice with a heap" },
  { number: 502, title: "IPO", relation: 'similar_to', pattern: "pick the best option when you can afford it" },
];

export const template = {
  category: "Greedy",
  pattern: "Max-heap of passed stations",
  templateName: "minimum-number-of-refueling-stops",
  title: "Minimum Number of Refueling Stops",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Fuel limit", text: "Change the starting fuel and the target." },
    { name: "Unreachable", text: "Return -1 when the heap is empty and the target is not reached." },
  ],
  patterns: [
    { name: "Lazy decision", text: "Take fuel only when you need it." },
    { name: "Largest first", text: "Use the largest passed station first." },
  ],
};
