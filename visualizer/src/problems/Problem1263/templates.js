// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Search over combined states",
  templateName: "problem1263-main",
  title: "Minimum Moves to Move a Box to Their Target Location",
  similarProblems: [
    {
      "number": 773,
      "title": "Sliding Puzzle",
      "relation": "similar_to",
      "pattern": "state search"
    },
    {
      "number": 1293,
      "title": "Shortest Path in a Grid with Obstacles Elimination",
      "relation": "similar_to",
      "pattern": "search with extra state"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Cost per push", text: "Give pushes cost one and walks cost zero with a double-ended queue." },
    { name: "Plain search", text: "Use a standard queue by treating each push as one level." },
  ],
  patterns: [
    { name: "State is box plus player", text: "The box and the player together define the position." },
    { name: "Push needs a free cell behind", text: "A push is legal only if the player can stand opposite the box." },
  ],
};
