// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Row DP with two minima",
  templateName: "problem1289-main",
  title: "Minimum Falling Path Sum II",
  similarProblems: [
    {
      "number": 931,
      "title": "Minimum Falling Path Sum",
      "relation": "similar_to",
      "pattern": "falling path DP"
    },
    {
      "number": 64,
      "title": "Minimum Path Sum",
      "relation": "similar_to",
      "pattern": "grid DP"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Adjacent columns allowed", text: "Reduces to the standard falling path with three neighbours." },
    { name: "Maximum instead", text: "Track the two largest values instead." },
  ],
  patterns: [
    { name: "Keep two best", text: "The best and second best of the previous row cover every column." },
    { name: "Row by row", text: "Each row depends only on the previous row." },
  ],
};
