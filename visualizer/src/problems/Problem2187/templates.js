// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find the earliest time at which the buses together complete the required trips.
import { python } from './algorithm';

const SIMILAR = [
  { number: 875, title: "Koko Eating Bananas", relation: 'similar_to', pattern: "binary search on a rate" },
  { number: 1011, title: "Capacity To Ship Packages Within D Days", relation: 'similar_to', pattern: "binary search on capacity" },
  { number: 410, title: "Split Array Largest Sum", relation: 'similar_to', pattern: "feasibility test" },
];

export const template = {
  category: "Binary search",
  pattern: "Search on the answer",
  templateName: "binary-search-time",
  title: "Minimum Time to Complete Trips",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different resource", text: "Replace the feasibility test." },
    { name: "Fastest bus first", text: "Sort buses to prune early." },
  ],
  patterns: [
    { name: "Monotone check", text: "More time never completes fewer trips." },
    { name: "Search bounds", text: "Low is one, high is the slowest bus times the trips." },
  ],
};
