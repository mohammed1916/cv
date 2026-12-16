// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1696, title: "Jump Game VI", relation: "similar_to", pattern: "best score reaching each position from earlier ones" },
  { number: 45, title: "Jump Game II", relation: "similar_to", pattern: "reach the end of an array with jumps" },
];

export const template = {
  category: "Dynamic Programming",
  pattern: "Best hop score by last position",
  templateName: "best-hop-score-dp",
  title: "Maximum Array Hopping Score I",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Faster search", text: "Keep a running best so that each position reads one value, giving a linear pass." },
    { name: "Score rule", text: "Change the score of a hop to the distance times the value at the origin instead of the target." },
    { name: "Jump limit", text: "Limit the jump length with a window of allowed earlier positions." },
  ],
  patterns: [
    { name: "Best at each end", text: "best[j] is the largest score to land on j from any earlier position." },
    { name: "Try every origin", text: "For each target try every earlier index and keep the largest." },
    { name: "Last position", text: "The answer is best at the last index." },
  ],
};
