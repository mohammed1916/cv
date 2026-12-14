// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Linked List",
  pattern: "Single pass insertion",
  templateName: "insert-greatest-common-divisors-in-linked-list",
  title: "Insert Greatest Common Divisors in Linked List",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Single pass insertion", text: "Walk the list, and insert the gcd between each node and its successor." },
  ],
};
