// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Merge neighbouring numbers that share a common factor into their least common multiple until none remain.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1047, title: "Remove All Adjacent Duplicates In String", relation: 'similar_to', pattern: "stack of neighbours" },
  { number: 735, title: "Asteroid Collision", relation: 'similar_to', pattern: "stack with repeated merging" },
  { number: 84, title: "Largest Rectangle in Histogram", relation: 'similar_to', pattern: "stack with repeated pops" },
];

export const template = {
  category: "Stack",
  pattern: "Stack merging",
  templateName: "stack-merge",
  title: "Replace Non-Coprime Numbers in Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different merge rule", text: "Change the test and the merged value." },
    { name: "Count merges", text: "Return the number of merges." },
  ],
  patterns: [
    { name: "Stack top compare", text: "Compare the new value to the top." },
    { name: "Repeat while mergeable", text: "Keep merging until coprime." },
  ],
};
