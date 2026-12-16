import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Breadth-First Search",
  pattern: "Search over reachable strings",
  templateName: "sorted-position-diff",
  title: "Minimum operations to sort a string",
  similarProblems: [
    { number: 752, title: "Open the Lock", relation: "similar_to", pattern: "breadth-first search over states with a move set" },
    { number: 773, title: "Sliding Puzzle", relation: "similar_to", pattern: "fewest moves between two arrangements" },
  ],
  code: python,
  commonChanges: [
    { name: "Whole-string sort allowed", text: "If sorting the entire string is allowed, the answer is at most one." },
    { name: "Limit the length", text: "Restrict the substring length to model a window limit." },
    { name: "Closed form", text: "Compare s with its sorted form; the first and last mismatch positions decide the answer in a few cases." },
  ],
  patterns: [
    { name: "Level by level", text: "Each level applies one operation to all strings in the level." },
    { name: "Seen set", text: "A visited set avoids repeating strings that appear at several levels." },
  ],
};
