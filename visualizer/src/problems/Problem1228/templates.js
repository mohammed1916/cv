// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Binary Search",
  pattern: "Binary search on an expected value",
  templateName: "problem1228-main",
  title: "Missing Number In Arithmetic Progression",
  similarProblems: [
    {
      "number": 162,
      "title": "Find Peak Element",
      "relation": "similar_to",
      "pattern": "binary search on a local property"
    },
    {
      "number": 268,
      "title": "Missing Number",
      "relation": "similar_to",
      "pattern": "find the one absent value"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Descending order", text: "If the progression falls, the same expected value formula works with a negative step." },
    { name: "Different test", text: "Compare index against expected value to find the first mismatch." },
  ],
  patterns: [
    { name: "Expected value check", text: "At each index compute what the value should be and compare it with the real one." },
    { name: "First bad index", text: "Binary search for the first index where the prediction fails." },
  ],
};
