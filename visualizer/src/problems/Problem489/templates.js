// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "DFS and backtracking",
  pattern: "DFS with return path",
  templateName: "dfs-with-return-path",
  title: "Robot Room Cleaner",
  similarProblems: [
    { number: 200, title: "Number of Islands", relation: 'similar_to', pattern: "dfs with return path" },
    { number: 79, title: "Word Search", relation: 'similar_to', pattern: "dfs with return path" },
  ],
  code: python,
  commonChanges: [
    { name: "Sensing model", text: "Without coordinates, track positions relative to the start." },
    { name: "Direction order", text: "Turn in a fixed order so every neighbor is tried once." },
  ],
  patterns: [
    { name: "Backtrack step", text: "After a branch, turn around, step back and face the original way." },
    { name: "Visited set", text: "Record cleaned cells with relative coordinates to avoid repeats." },
  ],
};
