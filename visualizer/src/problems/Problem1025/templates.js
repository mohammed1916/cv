// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Win and lose states",
  templateName: "problem1025-win-and-lose-states",
  title: "Divisor Game",
  similarProblems: [
    { number: 292, title: "Nim Game", relation: 'similar_to', pattern: "win or lose from a count" },
    { number: 877, title: "Stone Game", relation: 'similar_to', pattern: "winning position" },
    { number: 486, title: "Predict the Winner", relation: 'similar_to', pattern: "two-player DP" },
  ],
  code: python,
  commonChanges: [
    { name: "Moves", text: "The legal moves are the proper divisors of the current number." },
    { name: "Parity shortcut", text: "For this game, the first player wins when n is even." },
  ],
  patterns: [
    { name: "Win means a losing next state", text: "A state is winning if one move leads to a losing state." },
    { name: "Build upward", text: "Fill states from small to large." },
  ],
};
