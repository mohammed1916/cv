// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Walk from each node counting primes",
  templateName: "count-valid-paths-in-a-tree",
  title: "Count Valid Paths in a Tree",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Walk from each node counting primes", text: "From each start, walk outward while tracking how many prime-labeled nodes are on the path." },
  ],
};
