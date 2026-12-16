// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: tiling recurrence.
import { python } from './algorithm'

const SIMILAR = [
  { number: 70, title: "Climbing Stairs", relation: 'similar_to', pattern: "same tiling recurrence idea" },
  { number: 62, title: "Unique Paths", relation: 'similar_to', pattern: "same tiling recurrence idea" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Tiling recurrence",
  templateName: "tiling-recurrence",
  title: "Domino and Tromino Tiling",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Modulus", text: "Reduce each step by the modulus." },
    { name: "Pieces", text: "Each new piece type adds a recurrence term." },
  ],
  patterns: [
    { name: "Recurrence", text: "f(n) uses f(n minus one) twice plus f(n minus three)." },
    { name: "Base cases", text: "Small widths are set by hand." },
  ],
};
