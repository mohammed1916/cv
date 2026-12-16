// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Union find",
  pattern: "Smallest root",
  templateName: "problem1061-smallest-root",
  title: "Lexicographically smallest equivalent string",
  similarProblems: [
    { number: 990, title: "Satisfiability of Equality Equations", relation: 'similar_to', pattern: "group equal letters" },
    { number: 684, title: "Redundant Connection", relation: 'similar_to', pattern: "union find on pairs" },
  ],
  code: python,
  commonChanges: [
    { name: "Root rule", text: "Always make the smaller letter the root." },
    { name: "Pair source", text: "Pairs may come from strings or equations." },
  ],
  patterns: [
    { name: "Union by pairs", text: "Union s1 and s2 at the same index." },
    { name: "Find then map", text: "Replace each letter by the root of its group." },
  ],
};
