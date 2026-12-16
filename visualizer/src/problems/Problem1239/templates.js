// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Backtracking",
  pattern: "Subset search with a mask",
  templateName: "problem1239-main",
  title: "Maximum Length of a Concatenated String with Unique Characters",
  similarProblems: [
    {
      "number": 78,
      "title": "Subsets",
      "relation": "similar_to",
      "pattern": "include or skip each item"
    },
    {
      "number": 1255,
      "title": "Maximum Score Words Formed by Letters",
      "relation": "similar_to",
      "pattern": "subset search with a resource limit"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Score instead of length", text: "Replace the length with a score and keep the same include or skip structure." },
    { name: "Bit mask test", text: "Store each word as a letter mask so two words conflict when masks overlap." },
  ],
  patterns: [
    { name: "Include or skip", text: "Each word is either added or left out." },
    { name: "Prune on conflict", text: "Skip a branch the moment a letter repeats." },
  ],
};
