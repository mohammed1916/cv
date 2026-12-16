// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Round simulation.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1823, title: "Find the Winner of the Circular Game", relation: 'similar_to', pattern: "elimination simulation" },
  { number: 464, title: "Can I Win", relation: 'similar_to', pattern: "game search with state" },
];

export const template = {
  category: "Recursion",
  pattern: "Round simulation",
  templateName: 'problem1900-main',
  title: "The Earliest and Latest Rounds Where Players Compete",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Search", text: "Memoize on positions." },
    { name: "Output", text: "Return both rounds." },
  ],
  patterns: [
    { name: "Fold positions", text: "Mirror pairs." },
    { name: "Min and max", text: "Try outcomes." },
  ],
};
