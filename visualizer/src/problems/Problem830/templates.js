// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 443, title: "String Compression", relation: 'similar_to', pattern: "group consecutive equal characters" },
  { number: 1446, title: "Consecutive Characters", relation: 'similar_to', pattern: "longest run of a letter" },
  { number: 485, title: "Max Consecutive Ones", relation: 'similar_to', pattern: "count a run while it continues" },
];

export const template = {
  category: "Two pointers",
  pattern: "Run detection",
  templateName: "positions-of-large-groups",
  title: "Positions of Large Groups",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Run threshold", text: "Change the length cutoff from 3." },
    { name: "Output", text: "Return positions, lengths or the longest run." },
  ],
  patterns: [
    { name: "Scan with a start", text: "Remember where the current run began." },
    { name: "Close on change", text: "Close the run when the letter changes or the string ends." },
  ],
};
