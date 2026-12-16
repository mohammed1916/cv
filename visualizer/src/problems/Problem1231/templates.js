// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Binary Search",
  pattern: "Binary search on the answer",
  templateName: "problem1231-main",
  title: "Divide Chocolate",
  similarProblems: [
    {
      "number": 410,
      "title": "Split Array Largest Sum",
      "relation": "similar_to",
      "pattern": "binary search on the answer with a greedy check"
    },
    {
      "number": 1011,
      "title": "Capacity To Ship Packages Within D Days",
      "relation": "similar_to",
      "pattern": "monotone feasibility check"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Maximize versus minimize", text: "Here the answer is a minimum to maximize, so move toward larger guesses when the check passes." },
    { name: "Piece count", text: "The check compares the number of pieces cut with k plus one." },
  ],
  patterns: [
    { name: "Feasibility check", text: "A guess is good when greedy cutting gives enough pieces." },
    { name: "Monotone answer space", text: "If a guess works, every smaller guess works too." },
  ],
};
