// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Score and count DP",
  templateName: "problem1301-main",
  title: "Number of Paths with Max Score",
  similarProblems: [
    {
      "number": 64,
      "title": "Minimum Path Sum",
      "relation": "similar_to",
      "pattern": "grid path DP"
    },
    {
      "number": 63,
      "title": "Unique Paths II",
      "relation": "similar_to",
      "pattern": "grid paths with obstacles"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Modulo counts", text: "Take the count modulo a large prime." },
    { name: "Different directions", text: "Change the neighbours used for each cell." },
  ],
  patterns: [
    { name: "Pair per cell", text: "Store the best score and its path count." },
    { name: "Merge ties", text: "Add counts when two neighbours give the same score." },
  ],
};
