// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Decide whether Alice wins a game where each player removes only pieces of their own colour that have the same colour on both sides.
import { python } from './algorithm';

const SIMILAR = [
  { number: 877, title: "Stone Game", relation: 'similar_to', pattern: "decide a two-player winner" },
  { number: 1759, title: "Count Number of Homogenous Substrings", relation: 'similar_to', pattern: "count over runs of equal characters" },
  { number: 292, title: "Nim Game", relation: 'similar_to', pattern: "win condition from a count" },
];

export const template = {
  category: "Greedy",
  pattern: "Count moves per colour",
  templateName: "run-length-moves",
  title: "Remove Colored Pieces if Both Neighbors are the Same Color",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More colours", text: "Keep one counter per colour and compare the counters you care about." },
    { name: "Different run rule", text: "Change the run length that frees a move." },
  ],
  patterns: [
    { name: "Run contribution", text: "A run of length L adds L minus 2 moves when L is at least 3." },
    { name: "Compare counts", text: "The winner is decided by comparing totals, not by simulating turns." },
  ],
};
