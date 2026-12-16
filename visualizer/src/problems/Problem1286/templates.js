// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Design",
  pattern: "Lexicographic combination iterator",
  templateName: "problem1286-main",
  title: "Iterator for Combination",
  similarProblems: [
    {
      "number": 77,
      "title": "Combinations",
      "relation": "similar_to",
      "pattern": "all combinations"
    },
    {
      "number": 60,
      "title": "Permutation Sequence",
      "relation": "similar_to",
      "pattern": "ordered enumeration"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Bitmask enumeration", text: "Count masks from high to low and filter by bit count." },
    { name: "Precompute all", text: "Build the whole list in the constructor." },
  ],
  patterns: [
    { name: "Next in order", text: "Advance the rightmost movable position." },
    { name: "Lazy generation", text: "Produce one item per call." },
  ],
};
