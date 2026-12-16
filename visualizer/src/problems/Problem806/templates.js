// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 68, title: "Text Justification", relation: 'similar_to', pattern: "pack items into lines of fixed width" },
  { number: 2138, title: "Divide a String Into Groups of Size k", relation: 'similar_to', pattern: "cut a string into groups with a size rule" },
];

export const template = {
  category: "Simulation",
  pattern: "Greedy line filling",
  templateName: "number-of-lines-to-write-string",
  title: "Number of Lines To Write String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Line width", text: "Change the width constant to fit different line limits." },
    { name: "What is returned", text: "Return line count, last line width, or the full layout." },
  ],
  patterns: [
    { name: "Overflow check", text: "Start a new line before adding an item that no longer fits." },
    { name: "Running width", text: "One counter holds the width of the current line." },
  ],
};
