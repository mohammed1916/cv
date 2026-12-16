// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Add cells in reverse and merge land with union-find.
import { python } from './algorithm';

const SIMILAR = [
  { number: 778, title: "Swim in Rising Water", relation: 'similar_to', pattern: "grid path versus time" },
  { number: 1631, title: "Path With Minimum Effort", relation: 'similar_to', pattern: "path search in a grid" },
];

export const template = {
  category: "Union-find",
  pattern: "Reverse flood with union-find",
  templateName: "reverse-flood-dsu",
  title: "Last crossing day",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Forward search", text: "Binary search the day and run a search each time." },
    { name: "Eight directions", text: "Allow diagonal steps by adding neighbours." },
  ],
  patterns: [
    { name: "Reverse time", text: "Undoing floods adds land, so unions only grow." },
    { name: "Virtual rows", text: "Add top and bottom virtual nodes." },
  ],
};
