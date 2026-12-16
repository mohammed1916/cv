// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Sort then weighted LIS.
import { python } from './algorithm';

const SIMILAR = [
  { number: 354, title: "Russian Doll Envelopes", relation: 'similar_to', pattern: "nesting under a partial order" },
  { number: 300, title: "Longest Increasing Subsequence", relation: 'similar_to', pattern: "chain DP" },
];

export const template = {
  category: "Dynamic Programming",
  pattern: "Sort then weighted LIS",
  templateName: 'problem1691-main',
  title: "Maximum Height by Stacking Cuboids",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Dimension", text: "Use any extra dimension in the sort." },
    { name: "Objective", text: "Maximize the height instead of the count." },
  ],
  patterns: [
    { name: "Normalize rotations", text: "Sort each box dimensions." },
    { name: "Chain DP", text: "Best stack ending at a box." },
  ],
};
