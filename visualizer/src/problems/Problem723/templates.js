// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: mark, clear, drop.
import { python } from './algorithm'

const SIMILAR = [
  { number: 1209, title: "Remove All Adjacent Duplicates in String II", relation: 'similar_to', pattern: "same mark, clear, drop idea" },
  { number: 289, title: "Game of Life", relation: 'similar_to', pattern: "same mark, clear, drop idea" },
];

export const template = {
  category: "Simulation",
  pattern: "Mark, clear, drop",
  templateName: "grid-crush-simulation",
  title: "Candy Crush",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Run length", text: "Change the threshold of three to another length." },
    { name: "Gravity", text: "Compact each column towards the floor after clearing." },
  ],
  patterns: [
    { name: "Mark first", text: "Collect all runs before clearing so simultaneous runs are not missed." },
    { name: "Repeat until stable", text: "Loop while the last pass cleared at least one cell." },
  ],
};
