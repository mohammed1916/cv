// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count stones by remainder modulo three.
import { python } from './algorithm';

const SIMILAR = [
  { number: 877, title: "Stone Game", relation: 'similar_to', pattern: "two-player game" },
  { number: 1140, title: "Stone Game II", relation: 'similar_to', pattern: "game strategy" },
];

export const template = {
  category: "Game theory",
  pattern: "Counts by remainder",
  templateName: "mod-three-game",
  title: "Stone Game IX",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other modulus", text: "Use another modulus." },
    { name: "More players", text: "Track whose turn." },
  ],
  patterns: [
    { name: "Count remainders", text: "Three counts." },
    { name: "Parity of zeros", text: "Zeros flip the turn." },
  ],
};
