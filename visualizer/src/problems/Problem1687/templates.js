// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Bit Manipulation",
  pattern: "Windowed DP with prefix sums",
  templateName: "delivering-boxes-from-storage-to-ports",
  title: "Delivering Boxes from Storage to Ports",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Windowed DP with prefix sums", text: "Compute the cheapest cost over the boxes in a sliding window, using prefix sums." },
  ],
};
