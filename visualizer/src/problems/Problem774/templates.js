// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: search on the gap.
import { python } from './algorithm'

const SIMILAR = [
  { number: 410, title: "Split Array Largest Sum", relation: 'similar_to', pattern: "same search on the gap idea" },
  { number: 875, title: "Koko Eating Bananas", relation: 'similar_to', pattern: "same search on the gap idea" },
];

export const template = {
  category: "Binary search",
  pattern: "Search on the gap",
  templateName: "binary-search-real-answer",
  title: "Minimize Max Distance to Gas Station",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Precision", text: "Stop when the range falls below a tolerance." },
    { name: "Count rule", text: "Each gap needs ceiling of gap over limit minus one stations." },
  ],
  patterns: [
    { name: "Feasibility test", text: "Count stations needed for a target gap." },
    { name: "Real search", text: "Binary search over decimal values." },
  ],
};
