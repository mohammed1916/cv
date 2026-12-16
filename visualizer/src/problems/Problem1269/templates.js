// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Walk counting table",
  templateName: "problem1269-main",
  title: "Number of Ways to Stay in the Same Place After Some Steps",
  similarProblems: [
    {
      "number": 70,
      "title": "Climbing Stairs",
      "relation": "similar_to",
      "pattern": "ways per step"
    },
    {
      "number": 62,
      "title": "Unique Paths",
      "relation": "similar_to",
      "pattern": "counting paths"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Bound the position", text: "The pointer cannot go beyond half the steps, so cap the table width." },
    { name: "Different moves", text: "Change the list of moves added per cell." },
  ],
  patterns: [
    { name: "Sum of neighbours", text: "The count at a cell is the sum of the previous counts at itself and next to it." },
    { name: "Reachable window", text: "Only cells near the start can return in time." },
  ],
};
