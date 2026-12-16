// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Best difference from each suffix.
import { python } from './algorithm';

const SIMILAR = [
  { number: 877, title: "Stone Game", relation: "similar_to", pattern: "optimal play with scores" },
  { number: 1140, title: "Stone Game II", relation: "similar_to", pattern: "a state with a changing take limit" },
  { number: 486, title: "Predict the Winner", relation: "similar_to", pattern: "difference-based DP" },
];

export const template = {
  category: "Game DP",
  pattern: "Best difference from each suffix",
  templateName: "best-difference-from-each-suffix",
  title: "Stone Game III",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Take range", text: "Change how many piles can be taken." },
    { name: "Objective", text: "Return the score instead of the winner." },
  ],
  patterns: [
    { name: "Score difference", text: "Track mine minus theirs." },
    { name: "Suffix state", text: "The state is the start index." },
  ],
};
