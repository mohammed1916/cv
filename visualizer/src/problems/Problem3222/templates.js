// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 292, title: "Nim Game", relation: "similar_to", pattern: "win or lose decided by parity" },
  { number: 1025, title: "Divisor Game", relation: "similar_to", pattern: "winner decided by a parity rule" },
];

export const template = {
  category: 'Math',
  pattern: 'Parity of the number of turns',
  templateName: 'approach-parity-of-the-number-of-turns',
  title: 'Find the Winning Player in Coin Game',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: "Coin values", text: "Change the coin values; the number of turns is the limit set by the scarcer coin." },
    { name: "Starter", text: "Swap who starts if the statement changes it." },
    { name: "Misere", text: "If the last mover loses, flip the parity test." },
  ],
  patterns: [
    { name: "Turn count", text: "Each turn uses one 75 coin and four 10 coins, so the turn count is min(x, y div 4)." },
    { name: "Parity wins", text: "An odd turn count means the first player makes the last move." },
  ],
};
