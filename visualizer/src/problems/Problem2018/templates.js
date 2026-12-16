// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Scan each row and column for a slot of the right length.
import { python } from './algorithm';

const SIMILAR = [
  { number: 79, title: "Word Search", relation: 'similar_to', pattern: "word on a grid" },
  { number: 212, title: "Word Search II", relation: 'similar_to', pattern: "several words on a grid" },
];

export const template = {
  category: "Grid scan",
  pattern: "Slot matching",
  templateName: "slot-match-scan",
  title: "Word in a crossword",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Reverse", text: "Match backwards as well." },
    { name: "Count slots", text: "Count slots rather than test." },
  ],
  patterns: [
    { name: "Both directions", text: "Forward and backward." },
    { name: "Boundary check", text: "Slot edges are blockers or borders." },
  ],
};
