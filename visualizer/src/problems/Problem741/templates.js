// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: two simultaneous paths.
import { python } from './algorithm'

const SIMILAR = [
  { number: 64, title: "Minimum Path Sum", relation: 'similar_to', pattern: "same two simultaneous paths idea" },
  { number: 174, title: "Dungeon Game", relation: 'similar_to', pattern: "same two simultaneous paths idea" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Two simultaneous paths",
  templateName: "two-walker-dp",
  title: "Cherry Pickup",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Walkers", text: "Move both walkers by the same number of steps so one index suffices." },
    { name: "Shared cell", text: "Count a cherry once when both stand on it." },
  ],
  patterns: [
    { name: "State", text: "Step count plus both row positions." },
    { name: "Blocked cells", text: "Mark them unreachable with a very low value." },
  ],
};
