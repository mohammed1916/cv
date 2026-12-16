// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Maximise the minimum.
import { python } from './algorithm';

const SIMILAR = [
  { number: 875, title: "Koko Eating Bananas", relation: 'similar_to', pattern: "binary search over an answer" },
  { number: 410, title: "Split Array Largest Sum", relation: 'similar_to', pattern: "a feasibility check with a search" },
  { number: 1011, title: "Capacity To Ship Packages Within D Days", relation: 'similar_to', pattern: "minimising a maximum by search" },
];

export const template = {
  category: "Binary search",
  pattern: "Maximise the minimum",
  templateName: "maximise-the-minimum",
  title: "Magnetic Force Between Two Balls",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Minimise a maximum", text: "Flip the direction of the search." },
    { name: "Different count", text: "Change the number of items placed." },
  ],
  patterns: [
    { name: "Greedy placement", text: "Place the next item at the first valid position." },
    { name: "Feasibility is monotone", text: "A smaller gap is always still possible." },
  ],
};
