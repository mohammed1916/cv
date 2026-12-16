// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Backtracking",
  pattern: "Fill first empty cell",
  templateName: "problem1240-main",
  title: "Tiling a Rectangle with the Fewest Squares",
  similarProblems: [
    {
      "number": 37,
      "title": "Sudoku Solver",
      "relation": "similar_to",
      "pattern": "fill the first empty cell and backtrack"
    },
    {
      "number": 51,
      "title": "N-Queens",
      "relation": "similar_to",
      "pattern": "place pieces and undo"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Different tile shapes", text: "Change the candidate tiles tried at the first empty cell." },
    { name: "Bound by best", text: "Stop a branch as soon as it uses as many tiles as the best answer." },
  ],
  patterns: [
    { name: "First empty cell", text: "Always fill the first empty cell so each layout is built in one order." },
    { name: "Prune with a bound", text: "Abandon branches that cannot beat the best." },
  ],
};
