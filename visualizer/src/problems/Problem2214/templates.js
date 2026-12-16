// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 121, title: "Best Time to Buy and Sell Stock", relation: 'similar_to', pattern: "pick the single best element" },
  { number: 53, title: "Maximum Subarray", relation: 'similar_to', pattern: "track a running best" },
  { number: 1647, title: "Minimum Deletions to Make Character Frequencies Unique", relation: 'similar_to', pattern: "greedy over sorted values" },
];

export const template = {
  category: "Greedy",
  pattern: "Total minus best armor save",
  templateName: "minimum-health-to-beat-game",
  title: "Minimum Health to Beat Game",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Multiple armors", text: "Several armors need a sort or heap of the best saves." },
    { name: "Health floor", text: "Add one because health must stay above zero." },
  ],
  patterns: [
    { name: "Sum then save", text: "Add all damage, then subtract the largest save." },
    { name: "Armor cap", text: "The save is the smaller of armor and that level damage." },
  ],
};
