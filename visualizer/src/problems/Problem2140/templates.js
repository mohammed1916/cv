// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Earn the most points over questions where answering one forces skipping the next few.
import { python } from './algorithm';

const SIMILAR = [
  { number: 198, title: "House Robber", relation: 'similar_to', pattern: "take or skip with a gap" },
  { number: 740, title: "Delete and Earn", relation: 'similar_to', pattern: "take or skip with a conflict rule" },
  { number: 139, title: "Word Break", relation: 'similar_to', pattern: "dynamic programming over positions" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Best from index to the end",
  templateName: "best-from-end",
  title: "Solving Questions With Brainpower",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different jump", text: "Change the next index after answering." },
    { name: "Count ways", text: "Add instead of maximise." },
  ],
  patterns: [
    { name: "Right to left", text: "Compute from the end so later answers are ready." },
    { name: "Take or skip", text: "dp[i] is the larger of skipping and answering." },
  ],
};
