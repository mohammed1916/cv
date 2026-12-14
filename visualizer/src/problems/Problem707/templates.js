// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Linked List",
  pattern: "Sentinel head and walk",
  templateName: "design-linked-list",
  title: "Design Linked List",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Sentinel head and walk", text: "Walk to the target index and splice nodes in or out; a sentinel keeps edges uniform." },
  ],
};
