import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Simulation",
  pattern: "Alternating active player",
  templateName: "find-the-score-difference-in-a-game",
  title: "Find the Score Difference in a Game",
  similarProblems: [
    { number: 1535, title: "Find the Winner of an Array Game", relation: "similar_to", pattern: "simulate turns and keep running state" },
    { number: 2038, title: "Remove Colored Pieces if Both Neighbors are the Same Color", relation: "similar_to", pattern: "turn-based game decided by a simple scan" },
  ],
  code: python,
  commonChanges: [
    { name: "Different swap rule", text: "Change the odd-points swap or the every-sixth-game swap to the statement rule." },
    { name: "Order of the swaps", text: "If the rule swap happens after scoring instead of before, move the score line." },
    { name: "Report the winner", text: "Return the sign of the difference or the winner index instead of the difference." },
  ],
  patterns: [
    { name: "Flip a flag", text: "A single 0 or 1 flag says who is active; XOR with 1 swaps it." },
    { name: "Index check", text: "The every-sixth rule uses i % 6 == 5 on a zero-based index." },
  ],
};
