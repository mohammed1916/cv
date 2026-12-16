// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Binary Search",
  pattern: "Search the answer",
  templateName: "problem1011-search-the-answer",
  title: "Capacity To Ship Packages Within D Days",
  similarProblems: [
    { number: 410, title: "Split Array Largest Sum", relation: 'similar_to', pattern: "binary search on a capacity" },
    { number: 875, title: "Koko Eating Bananas", relation: 'similar_to', pattern: "binary search on a rate" },
    { number: 1482, title: "Minimum Number of Days to Make m Bouquets", relation: 'similar_to', pattern: "binary search on a day count" },
  ],
  code: python,
  commonChanges: [
    { name: "Range", text: "Start at the heaviest package and end at the total weight." },
    { name: "Feasibility", text: "Greedily fill each day to test a capacity." },
  ],
  patterns: [
    { name: "Monotone check", text: "If a capacity works, any larger one also works." },
    { name: "Lowest feasible", text: "Move the upper bound down while the test passes." },
  ],
};
