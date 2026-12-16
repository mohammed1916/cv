// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Reach the target from one using the fewest increments and a limited number of doublings.
import { python } from './algorithm';

const SIMILAR = [
  { number: 991, title: "Broken Calculator", relation: 'similar_to', pattern: "work backwards from the target" },
  { number: 397, title: "Integer Replacement", relation: 'similar_to', pattern: "halve or step depending on parity" },
  { number: 650, title: "2 Keys Keyboard", relation: 'similar_to', pattern: "doubling steps to a target" },
];

export const template = {
  category: "Greedy",
  pattern: "Work backwards from the target",
  templateName: "reverse-greedy",
  title: "Minimum Moves to Reach Target Score",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different operation", text: "Swap the double for another operation and reverse it." },
    { name: "No limit", text: "Remove the budget and halve while even." },
  ],
  patterns: [
    { name: "Reverse thinking", text: "Run the operations backwards from the goal." },
    { name: "Budget check", text: "Stop halving when the budget is used." },
  ],
};
