// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Break the circle into two lines.
import { python } from './algorithm';

const SIMILAR = [
  { number: 198, title: "House Robber", relation: "similar_to", pattern: "no two adjacent picks" },
  { number: 213, title: "House Robber II", relation: "similar_to", pattern: "the same on a circle" },
  { number: 740, title: "Delete and Earn", relation: "similar_to", pattern: "picking removes neighbors" },
];

export const template = {
  category: "DP on a Circle",
  pattern: "Break the circle into two lines",
  templateName: "break-the-circle-into-two-lines",
  title: "Pizza With 3n Slices",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Pick count", text: "The number of picks changes the DP dimension." },
    { name: "Linear", text: "On a line, skip the two-case split." },
  ],
  patterns: [
    { name: "Two cases", text: "Either the first or the last slice is excluded." },
    { name: "DP by count", text: "State is the index and the picks used." },
  ],
};
