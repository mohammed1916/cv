// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Binary search on the answer.
import { python } from './algorithm';

const SIMILAR = [
  { number: 875, title: "Koko Eating Bananas", relation: 'similar_to', pattern: "binary search over a rate" },
  { number: 1011, title: "Capacity To Ship Packages Within D Days", relation: 'similar_to', pattern: "binary search over a capacity" },
  { number: 410, title: "Split Array Largest Sum", relation: 'similar_to', pattern: "search the answer with a feasibility check" },
];

export const template = {
  category: "Binary search",
  pattern: "Binary search on the answer",
  templateName: "search-on-answer",
  title: "Minimum Number of Days to Make m Bouquets",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different goal", text: "Change the feasibility check but keep the search." },
    { name: "Day range", text: "Use the minimum and maximum bloom day as bounds." },
  ],
  patterns: [
    { name: "Monotone check", text: "A later day can only help, so binary search works." },
    { name: "Count runs", text: "Reset the run length when a flower has not bloomed." },
  ],
};
