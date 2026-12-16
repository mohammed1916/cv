// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 518, title: "Coin Change II", relation: "similar_to", pattern: "count ways with unlimited coins" },
  { number: 322, title: "Coin Change", relation: "similar_to", pattern: "dp table over amounts with coin types" },
];

export const template = {
  category: 'Array',
  pattern: 'Coin dynamic programming',
  templateName: 'problem3183-main',
  title: 'The Number of Ways to Make the Sum',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Coin set", text: "Change the unlimited coin values to the ones in the statement." },
    { name: "Limited coin", text: "Handle a limited coin by adding one case per allowed count of that coin." },
    { name: "Modulo", text: "Take the table values modulo the stated number." },
  ],
  patterns: [
    { name: "Per-coin pass", text: "Loop coins on the outside and amounts ascending on the inside, so order does not matter." },
    { name: "Ways table", text: "ways[a] counts combinations that make amount a, starting with one way for zero." },
    { name: "Extra cases", text: "For the limited coin add the table at the amount, minus one coin, and minus two coins." },
  ],
};
