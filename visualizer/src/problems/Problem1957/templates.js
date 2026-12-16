// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Keep a letter unless the last two kept letters match it.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1047, title: "Remove All Adjacent Duplicates In String", relation: 'similar_to', pattern: "removes repeats while scanning" },
  { number: 1209, title: "Remove All Adjacent Duplicates in String II", relation: 'similar_to', pattern: "handles runs of a chosen length" },
];

export const template = {
  category: "Greedy string scan",
  pattern: "Keep if not the third in a run",
  templateName: "run-length-cap",
  title: "Fancy string",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different limit", text: "Change the allowed run length from two to another count." },
    { name: "Count removals", text: "Return how many letters were removed instead." },
  ],
  patterns: [
    { name: "Compare last two", text: "Only the last two kept letters matter." },
    { name: "Build as you go", text: "Append kept letters to a result." },
  ],
};
