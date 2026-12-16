// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Count by row pattern.
import { python } from './algorithm';

const SIMILAR = [
  { number: 256, title: "Paint House", relation: "similar_to", pattern: "colors with neighbor rules" },
  { number: 70, title: "Climbing Stairs", relation: "similar_to", pattern: "counting by a recurrence" },
  { number: 1220, title: "Count Vowels Permutation", relation: "similar_to", pattern: "transitions between states" },
];

export const template = {
  category: "Pattern DP",
  pattern: "Count by row pattern",
  templateName: "count-by-row-pattern",
  title: "Number of Ways to Paint N × 3 Grid",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Width", text: "More columns means more patterns." },
    { name: "Colors", text: "More colors change the transition counts." },
  ],
  patterns: [
    { name: "Two patterns", text: "Rows are either two-color or three-color." },
    { name: "Recurrence", text: "Next counts depend on previous counts." },
  ],
};
