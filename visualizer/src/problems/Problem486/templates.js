// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Game theory and DP",
  pattern: "Interval score difference",
  templateName: "interval-score-difference",
  title: "Predict the Winner",
  similarProblems: [
    { number: 877, title: "Stone Game", relation: 'similar_to', pattern: "interval score difference" },
    { number: 1140, title: "Stone Game II", relation: 'similar_to', pattern: "interval score difference" },
    { number: 1406, title: "Stone Game III", relation: 'similar_to', pattern: "interval score difference" },
  ],
  code: python,
  commonChanges: [
    { name: "Pick rule", text: "Change which ends may be taken and the transitions change with it." },
    { name: "Win test", text: "Compare the final score difference with zero for a win or tie." },
  ],
  patterns: [
    { name: "Score difference", text: "Let the table hold current player minus opponent for each interval." },
    { name: "Interval table", text: "Fill ranges from short to long using the two end picks." },
  ],
};
