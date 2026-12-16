// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Two agents row DP.
import { python } from './algorithm';

const SIMILAR = [
  { number: 741, title: "Cherry Pickup", relation: 'similar_to', pattern: "two paths through a grid" },
  { number: 64, title: "Minimum Path Sum", relation: 'similar_to', pattern: "a grid DP by row" },
  { number: 931, title: "Minimum Falling Path Sum", relation: 'similar_to', pattern: "three choices per row" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Two agents row DP",
  templateName: "two-agent-row-dp",
  title: "Cherry Pickup II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Minimise", text: "Take the minimum and add costs instead of cherries." },
    { name: "More robots", text: "Add a column dimension for each extra robot." },
  ],
  patterns: [
    { name: "State is column pair", text: "The row plus the two columns fix the state." },
    { name: "Same cell once", text: "Count a shared cell only one time." },
  ],
};
