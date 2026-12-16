// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 42, title: "Trapping Rain Water", relation: 'similar_to', pattern: "combine a left sweep with a right sweep" },
  { number: 135, title: "Candy", relation: 'similar_to', pattern: "two passes to satisfy neighbour rules" },
];

export const template = {
  category: "Two pass",
  pattern: "Force sweeps",
  templateName: "push-dominoes",
  title: "Push Dominoes",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Force strength", text: "Use distance from the last push as the force." },
    { name: "Tie rule", text: "Equal forces leave a domino upright." },
  ],
  patterns: [
    { name: "Left to right", text: "Record the distance to the nearest push from the left." },
    { name: "Right to left", text: "Record the distance from the right and compare." },
  ],
};
