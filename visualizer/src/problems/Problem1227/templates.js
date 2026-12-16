// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Symmetry argument",
  templateName: "problem1227-main",
  title: "Airplane Seat Assignment Probability",
  similarProblems: [
    {
      "number": 1467,
      "title": "Probability of a Two Boxes Having The Same Number of Distinct Balls",
      "relation": "similar_to",
      "pattern": "counting outcomes by symmetry"
    },
    {
      "number": 688,
      "title": "Knight Probability in Chessboard",
      "relation": "similar_to",
      "pattern": "probability tracked over repeated random steps"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Fixed first choice", text: "If the first passenger is not random, the answer follows from which seat they take." },
    { name: "More seats at risk", text: "If several passengers can be displaced at once, count how many seats the chain can close." },
  ],
  patterns: [
    { name: "Symmetry", text: "Two outcomes that look alike get equal probability, so no simulation is needed." },
    { name: "Case split on the first event", text: "Split by the first random choice and add the weighted cases." },
  ],
};
