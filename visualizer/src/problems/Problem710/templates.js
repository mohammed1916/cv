// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: remap table.
import { python } from './algorithm'

const SIMILAR = [
  { number: 398, title: "Random Pick Index", relation: 'similar_to', pattern: "same remap table idea" },
  { number: 528, title: "Random Pick with Weight", relation: 'similar_to', pattern: "same remap table idea" },
];

export const template = {
  category: "Hashing",
  pattern: "Remap table",
  templateName: "blacklist-remap",
  title: "Random Pick with Blacklist",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Table size", text: "The table needs one entry per banned value that sits below the new range size." },
    { name: "Draw source", text: "Swap the supplied draws for a random generator without touching the table." },
  ],
  patterns: [
    { name: "Precompute a map", text: "Spend setup work on a fixed mapping so each query is constant time." },
    { name: "Shrink the range", text: "Pick inside a smaller range, then translate the few unusable slots." },
  ],
};
