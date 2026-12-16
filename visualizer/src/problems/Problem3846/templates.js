import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Simulation",
  pattern: "Manhattan steps between keys",
  templateName: "consecutive-key-distance",
  title: "Total distance to type a string using one finger",
  similarProblems: [
    { number: 1138, title: "Alphabet Board Path", relation: "similar_to", pattern: "move on a letter grid and add up the steps" },
    { number: 1165, title: "Single-Row Keyboard", relation: "similar_to", pattern: "total distance to type a word with one finger" },
  ],
  code: python,
  commonChanges: [
    { name: "Different layout", text: "Change the row strings to the new keyboard; nothing else moves." },
    { name: "Two fingers", text: "Track two finger positions and pick the nearer finger for each letter." },
    { name: "Start key", text: "Change the starting key from a to the statement start." },
  ],
  patterns: [
    { name: "Coordinates per key", text: "Map each letter to a (row, column) pair once, then each step is a lookup." },
    { name: "Manhattan distance", text: "The cost of a move is the row gap plus the column gap." },
  ],
};
