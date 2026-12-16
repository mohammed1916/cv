// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Find, report, move to front.
import { python } from './algorithm';

const SIMILAR = [
  { number: 146, title: "LRU Cache", relation: "similar_to", pattern: "move used items to the front" },
  { number: 307, title: "Range Sum Query - Mutable", relation: "similar_to", pattern: "positions with updates" },
  { number: 1352, title: "Product of the Last K Numbers", relation: "similar_to", pattern: "queries over a changing list" },
];

export const template = {
  category: "Simulation",
  pattern: "Find, report, move to front",
  templateName: "find-report-move-to-front",
  title: "Queries on a Permutation With Key",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Structure", text: "Use a Fenwick tree to be faster." },
    { name: "Move", text: "Move to the back instead." },
  ],
  patterns: [
    { name: "Position equals count", text: "The position is the count of items before it." },
    { name: "Move to front", text: "The queried item takes position zero." },
  ],
};
