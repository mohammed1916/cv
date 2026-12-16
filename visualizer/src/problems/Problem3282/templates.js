// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 55, title: "Jump Game", relation: "similar_to", pattern: "reach the end with array jumps" },
  { number: 3205, title: "Maximum Array Hopping Score I", relation: "similar_to", pattern: "same score with a different rule" },
];

export const template = {
  category: 'Array',
  pattern: 'Track the running maximum',
  templateName: 'approach-track-the-running-maximum',
  title: 'Reach End of Array With Max Score',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: "Score by origin", text: "Here each step scores the distance times the value at the origin; flip it for the target." },
    { name: "Skip rule", text: "Allow a limit on the jump length, which changes the greedy to a window." },
    { name: "Return path", text: "Record the chosen stops if the path is needed." },
  ],
  patterns: [
    { name: "Running maximum", text: "Always jump from the largest value seen so far." },
    { name: "Add per step", text: "Each step adds the running maximum to the total." },
  ],
};
