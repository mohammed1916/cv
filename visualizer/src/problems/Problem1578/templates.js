// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Run with maximum kept.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1446, title: 'Consecutive Characters', relation: 'similar_to', pattern: 'grouping a string into runs of equal letters' },
  { number: 1047, title: "Remove All Adjacent Duplicates In String", relation: 'similar_to', pattern: "adjacent equal items" },
];

export const template = {
  category: "Greedy",
  pattern: "Run with maximum kept",
  templateName: "run-keep-max",
  title: "Minimum Time to Make Rope Colorful",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Minimum kept", text: "Keep the cheapest instead for an opposite goal." },
    { name: "Group runs", text: "Handle a run in one sum." },
  ],
  patterns: [
    { name: "Run total minus max", text: "Pay for all but the most expensive in a run." },
    { name: "Single scan", text: "Detect runs by comparing neighbours." },
  ],
};
