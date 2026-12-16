// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Depth counter.
import { python } from './algorithm';

const SIMILAR = [
  { number: 71, title: "Simplify Path", relation: 'similar_to', pattern: "a stack of path parts" },
  { number: 20, title: "Valid Parentheses", relation: 'similar_to', pattern: "a depth that rises and falls" },
];

export const template = {
  category: "Stack",
  pattern: "Depth counter",
  templateName: "depth-counter",
  title: "Crawler Log Folder",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Return the path", text: "Keep the stack to print the path." },
    { name: "More commands", text: "Add another command with its own effect." },
  ],
  patterns: [
    { name: "Depth as a number", text: "Only the depth matters, so a counter replaces the stack." },
    { name: "Clamp at zero", text: "The root is the floor." },
  ],
};
