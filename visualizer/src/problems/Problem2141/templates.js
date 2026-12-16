// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Run n computers at once for as long as possible by swapping batteries freely.
import { python } from './algorithm';

const SIMILAR = [
  { number: 875, title: "Koko Eating Bananas", relation: 'similar_to', pattern: "binary search on a rate" },
  { number: 1011, title: "Capacity To Ship Packages Within D Days", relation: 'similar_to', pattern: "binary search on a capacity" },
  { number: 410, title: "Split Array Largest Sum", relation: 'similar_to', pattern: "feasibility test with binary search" },
];

export const template = {
  category: "Binary search",
  pattern: "Search on the answer",
  templateName: "binary-search-on-answer",
  title: "Maximum Running Time of N Computers",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different resource", text: "Change the feasibility test and keep the search." },
    { name: "Sort instead", text: "Sort the batteries and drop the largest while they exceed the average." },
  ],
  patterns: [
    { name: "Search the answer", text: "Binary search over the time itself." },
    { name: "Feasibility check", text: "Test whether the supply meets the demand." },
  ],
};
