// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 258, title: "Add Digits", relation: 'similar_to', pattern: "repeated digit sums" },
  { number: 1556, title: "Thousand Separator", relation: 'similar_to', pattern: "chunk a string" },
  { number: 43, title: "Multiply Strings", relation: 'similar_to', pattern: "digit-by-digit arithmetic" },
];

export const template = {
  category: "Simulation",
  pattern: "Group and sum in rounds",
  templateName: "calculate-digit-sum-of-a-string",
  title: "Calculate Digit Sum of a String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Group size", text: "Change k to change how fast the string shrinks." },
    { name: "Stop rule", text: "Stop when the length is at most k." },
  ],
  patterns: [
    { name: "Chunk", text: "Split into groups of k from the left." },
    { name: "Join sums", text: "Write each sum as text and join them for the next round." },
  ],
};
