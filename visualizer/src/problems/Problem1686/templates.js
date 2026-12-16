// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Sort by combined value.
import { python } from './algorithm';

const SIMILAR = [
  { number: 877, title: "Stone Game", relation: 'similar_to', pattern: "two player stone choices" },
  { number: 1140, title: "Stone Game II", relation: 'similar_to', pattern: "alternating optimal play" },
];

export const template = {
  category: "Greedy",
  pattern: "Sort by combined value",
  templateName: 'problem1686-main',
  title: "Stone Game VI",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Key", text: "Rank by sum of both values since a take also denies the other." },
    { name: "Scoring", text: "Return win, lose or draw." },
  ],
  patterns: [
    { name: "Denial value", text: "A stone taken is also removed from the opponent." },
    { name: "Alternate picks", text: "Players take from a sorted list in turn." },
  ],
};
