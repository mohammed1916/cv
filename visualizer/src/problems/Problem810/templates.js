// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 292, title: "Nim Game", relation: 'similar_to', pattern: "win condition from a simple rule" },
  { number: 877, title: "Stone Game", relation: 'similar_to', pattern: "first player advantage" },
  { number: 486, title: "Predict the Winner", relation: 'similar_to', pattern: "decide whether the first player can win" },
];

export const template = {
  category: "Game theory",
  pattern: "Parity argument",
  templateName: "chalkboard-xor-game",
  title: "Chalkboard XOR Game",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Win condition", text: "The winner depends on the xor and the parity of the count." },
    { name: "Who moves first", text: "Swap the first-player rule to answer for the second player." },
  ],
  patterns: [
    { name: "Xor of all", text: "A single xor value summarises the board." },
    { name: "Parity shortcut", text: "An even count lets the first player avoid a losing turn." },
  ],
};
