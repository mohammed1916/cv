// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Interval dynamic programming",
  pattern: "State with extra equal boxes",
  templateName: "state-with-extra-equal-boxes",
  title: "Remove Boxes",
  similarProblems: [
    { number: 312, title: "Burst Balloons", relation: 'similar_to', pattern: "state with extra equal boxes" },
    { number: 488, title: "Zuma Game", relation: 'similar_to', pattern: "state with extra equal boxes" },
    { number: 664, title: "Strange Printer", relation: 'similar_to', pattern: "state with extra equal boxes" },
  ],
  code: python,
  commonChanges: [
    { name: "Score rule", text: "Change the square to another function of group size." },
    { name: "State size", text: "The extra count is the third table dimension." },
  ],
  patterns: [
    { name: "Merge equal boxes", text: "Attach later boxes of the same color to the left block." },
    { name: "Remove vs merge", text: "Either remove the leftmost group now, or merge it with a later equal box." },
  ],
};
