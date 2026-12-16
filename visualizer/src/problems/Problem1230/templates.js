// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Distribution over counts",
  templateName: "problem1230-main",
  title: "Toss Strange Coins",
  similarProblems: [
    {
      "number": 688,
      "title": "Knight Probability in Chessboard",
      "relation": "similar_to",
      "pattern": "probability tables built step by step"
    },
    {
      "number": 1269,
      "title": "Number of Ways to Stay in the Same Place After Some Steps",
      "relation": "similar_to",
      "pattern": "counting table over steps"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Exactly versus at least", text: "Sum the table entries from the target upward for at least that many heads." },
    { name: "Space saving", text: "Update the table from the high count down so one array suffices." },
  ],
  patterns: [
    { name: "Fold in one item", text: "Each coin turns the old table into a new one by shifting on heads and staying on tails." },
    { name: "Count index", text: "The table index is the number of heads so far." },
  ],
};
