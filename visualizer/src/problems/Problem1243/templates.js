// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Simulation",
  pattern: "Round by round update",
  templateName: "problem1243-main",
  title: "Array Transformation",
  similarProblems: [
    {
      "number": 289,
      "title": "Game of Life",
      "relation": "similar_to",
      "pattern": "update all cells from the previous state at once"
    },
    {
      "number": 832,
      "title": "Flipping an Image",
      "relation": "similar_to",
      "pattern": "array simulation"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Different rule", text: "Change the local rule applied to each interior value." },
    { name: "Round limit", text: "Stop after a fixed number of rounds instead of waiting for a steady state." },
  ],
  patterns: [
    { name: "Copy the previous round", text: "Read from the old array and write to a new one." },
    { name: "Stop when unchanged", text: "End the loop when a round changes nothing." },
  ],
};
