// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Reachability search",
  templateName: "problem1306-main",
  title: "Jump Game III",
  similarProblems: [
    {
      "number": 55,
      "title": "Jump Game",
      "relation": "similar_to",
      "pattern": "jumping reachability"
    },
    {
      "number": 45,
      "title": "Jump Game II",
      "relation": "similar_to",
      "pattern": "jumping with fewest steps"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Fewest jumps", text: "Use level-order search to get the shortest count." },
    { name: "Depth first", text: "A stack gives the same reachability." },
  ],
  patterns: [
    { name: "Visited marks", text: "Each index is visited once." },
    { name: "Two neighbours", text: "From i go to i plus or minus arr[i]." },
  ],
};
