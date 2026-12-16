// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count the values that have both a smaller and a larger value somewhere in the array.
import { python } from './algorithm';

const SIMILAR = [
  { number: 414, title: "Third Maximum Number", relation: 'similar_to', pattern: "track extremes" },
  { number: 628, title: "Maximum Product of Three Numbers", relation: 'similar_to', pattern: "use extremes of the array" },
  { number: 1608, title: "Special Array With X Elements Greater Than or Equal X", relation: 'similar_to', pattern: "count against thresholds" },
];

export const template = {
  category: "Scan",
  pattern: "Minimum and maximum",
  templateName: "min-max-count",
  title: "Count Elements With Strictly Smaller and Greater Elements",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "K smaller", text: "Sort and skip the first and last k." },
    { name: "Return the values", text: "Collect the values instead of counting." },
  ],
  patterns: [
    { name: "Two passes", text: "Find the bounds, then count." },
    { name: "Strict compare", text: "Use strict inequalities on both sides." },
  ],
};
