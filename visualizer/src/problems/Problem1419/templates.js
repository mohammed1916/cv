// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Frogs at each stage.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1189, title: "Maximum Number of Balloons", relation: "similar_to", pattern: "count letters of a word" },
  { number: 392, title: "Is Subsequence", relation: "similar_to", pattern: "letters in order" },
  { number: 20, title: "Valid Parentheses", relation: "similar_to", pattern: "matching in order" },
];

export const template = {
  category: "Counting States",
  pattern: "Frogs at each stage",
  templateName: "frogs-at-each-stage",
  title: "Minimum Number of Frogs Croaking",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Word", text: "Use another word with its letters." },
    { name: "Return", text: "Return the number of croaks." },
  ],
  patterns: [
    { name: "Stage counts", text: "A count for each letter stage." },
    { name: "Max active", text: "The peak of active frogs is the answer." },
  ],
};
