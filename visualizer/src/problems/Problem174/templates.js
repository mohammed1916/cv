// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 64, title: "Minimum Path Sum", relation: "similar_to", pattern: "cheapest path on a grid" },
  { number: 62, title: "Unique Paths", relation: "similar_to", pattern: "count paths on a grid" },
  { number: 120, title: "Triangle", relation: "similar_to", pattern: "bottom-up path table" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Backward grid table",
  templateName: "dungeon-backward-dp",
  title: "Dungeon Game",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Direction", text: "Work from the goal back because the need depends on the future path." },
    { name: "Moves", text: "Add more allowed moves to the minimum of next states." },
  ],
  patterns: [
    { name: "Need from the end", text: "Each cell stores the least health required on entering it." },
    { name: "Clamp at one", text: "Subtract the room value and never go below one." },
  ],
};
