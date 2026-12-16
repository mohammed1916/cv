// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Finish all laps in the least total time, choosing when to change tires with a fixed penalty.
import { python } from './algorithm';

const SIMILAR = [
  { number: 322, title: "Coin Change", relation: 'similar_to', pattern: "combine pieces to reach a total" },
  { number: 279, title: "Perfect Squares", relation: 'similar_to', pattern: "dynamic programming over a count" },
  { number: 70, title: "Climbing Stairs", relation: 'similar_to', pattern: "combine steps" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Best stretch then combine",
  templateName: "stretch-dp",
  title: "Minimum Time to Finish the Race",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different growth", text: "Change the lap cost formula." },
    { name: "No change penalty", text: "Set the change cost to zero." },
  ],
  patterns: [
    { name: "Best per stretch", text: "Precompute the best time for each stretch length." },
    { name: "Combine stretches", text: "dp[i] is the best over last stretch lengths." },
  ],
};
