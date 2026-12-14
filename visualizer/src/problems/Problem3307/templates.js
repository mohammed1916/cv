// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Track the length through operations",
  templateName: "find-the-k-th-character-in-string-game-ii",
  title: "Find the K-th Character in String Game II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Track the length through operations", text: "Track the length and the operation that covers position k, then walk back through the operations." },
  ],
};
