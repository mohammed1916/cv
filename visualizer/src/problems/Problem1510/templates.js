// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Win lose table.
import { python } from './algorithm';

const SIMILAR = [
  { number: 877, title: "Stone Game", relation: 'similar_to', pattern: "a win or lose game state" },
  { number: 1025, title: "Divisor Game", relation: 'similar_to', pattern: "a game on a number" },
  { number: 279, title: "Perfect Squares", relation: 'similar_to', pattern: "moves by square numbers" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Win lose table",
  templateName: "win-lose-dp",
  title: "Stone Game IV",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other moves", text: "Replace the squares with another move set." },
    { name: "Misere play", text: "Change which terminal state counts as a win." },
  ],
  patterns: [
    { name: "Win from a loss", text: "You win if you can reach a losing state for the opponent." },
    { name: "Fill upward", text: "Compute small counts first." },
  ],
};
