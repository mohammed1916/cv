// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1409, title: "Queries on a Permutation With Key", relation: "similar_to", pattern: "move an item to the front for each query" },
  { number: 146, title: "LRU Cache", relation: "similar_to", pattern: "most-recent-first ordering" },
];

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "alt-and-tab-simulation",
  title: "Alt and Tab Simulation",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Large input", text: "Walk the queries backward and take each window the first time it appears." },
    { name: "Move to back", text: "Reverse the order if the statement moves windows to the back." },
    { name: "Duplicates", text: "Skip a repeated window already placed." },
  ],
  patterns: [
    { name: "Reverse walk", text: "The last mention of a window decides its place at the front." },
    { name: "Untouched windows", text: "Windows never mentioned follow in their original order." },
  ],
};
