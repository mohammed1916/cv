import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Array",
  pattern: "Track last position of each value",
  templateName: "sorted-neighbour-min",
  title: "Minimum absolute difference between two values",
  similarProblems: [
    { number: 243, title: "Shortest Word Distance", relation: "similar_to", pattern: "smallest distance between two target values in a list" },
    { number: 821, title: "Shortest Distance to a Character", relation: "similar_to", pattern: "distance to the nearest target by index" },
  ],
  code: python,
  commonChanges: [
    { name: "More than two values", text: "Keep a last-position entry per value and compare against every other value." },
    { name: "Count pairs", text: "Count the pairs at the smallest distance instead of just reporting it." },
    { name: "Value distance", text: "Replace index distance by value distance if the statement asks for it." },
  ],
  patterns: [
    { name: "Remember the last index", text: "For each new value, compare it only against the latest index of the other value." },
    { name: "Edge cases", text: "If either value is missing the answer is -1." },
  ],
};
