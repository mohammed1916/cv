// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Try every column where the first robot turns down.
import { python } from './algorithm';

const SIMILAR = [
  { number: 303, title: "Range Sum Query - Immutable", relation: 'similar_to', pattern: "prefix sums" },
  { number: 64, title: "Minimum Path Sum", relation: 'similar_to', pattern: "grid paths" },
];

export const template = {
  category: "Prefix sums",
  pattern: "Split at each column",
  templateName: "two-row-split",
  title: "Grid game",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More rows", text: "Use a DP." },
    { name: "Maximise", text: "Switch the objective." },
  ],
  patterns: [
    { name: "Prefix of bottom", text: "Bottom row before the turn." },
    { name: "Suffix of top", text: "Top row after the turn." },
  ],
};
