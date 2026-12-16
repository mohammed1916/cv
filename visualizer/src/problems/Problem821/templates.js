// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 238, title: "Product of Array Except Self", relation: 'similar_to', pattern: "one pass from each side" },
  { number: 42, title: "Trapping Rain Water", relation: 'similar_to', pattern: "combine left and right information" },
];

export const template = {
  category: "Two pass",
  pattern: "Sweep both directions",
  templateName: "shortest-distance-to-a-character",
  title: "Shortest Distance to a Character",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Nearest of a class", text: "Replace the character with any marker value." },
    { name: "Single pass", text: "Track the last seen position to avoid two sweeps in some variants." },
  ],
  patterns: [
    { name: "Left sweep", text: "Distance to the closest earlier match." },
    { name: "Right sweep", text: "Distance to the closest later match, then take the minimum." },
  ],
};
