// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Invariant counting.
import { python } from './algorithm';

const SIMILAR = [
  { number: 292, title: "Nim Game", relation: 'similar_to', pattern: "closed form from a counting argument" },
  { number: 1342, title: "Number of Steps to Reduce a Number to Zero", relation: 'similar_to', pattern: "simple simulation or formula" },
];

export const template = {
  category: "Math",
  pattern: "Invariant counting",
  templateName: 'problem1688-main',
  title: "Count of Matches in Tournament",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Closed form", text: "Answer n - 1 without simulation." },
    { name: "Rounds", text: "Use halving with a bye for odd counts." },
  ],
  patterns: [
    { name: "Eliminate one", text: "Every match eliminates exactly one." },
    { name: "Simulation check", text: "Loop rounds to confirm." },
  ],
};
