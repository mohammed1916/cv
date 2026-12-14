// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Fill from the right",
  templateName: "taking-maximum-energy-from-the-mystic-dungeon",
  title: "Taking Maximum Energy From the Mystic Dungeon",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Fill from the right", text: "Each position's best total is its energy plus the best total from the position k steps ahead." },
  ],
};
