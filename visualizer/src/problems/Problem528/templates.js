// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Prefix sums and binary search",
  pattern: "Weighted random pick",
  templateName: "weighted-random-pick",
  title: "Random Pick with Weight",
  similarProblems: [
    { number: 497, title: "Random Point in Non-overlapping Rectangles", relation: 'similar_to', pattern: "weighted random pick" },
    { number: 710, title: "Random Pick with Blacklist", relation: 'similar_to', pattern: "weighted random pick" },
  ],
  code: python,
  commonChanges: [
    { name: "Weights", text: "Change weights and rebuild the prefix sums." },
    { name: "Search style", text: "Use the first prefix greater than the draw." },
  ],
  patterns: [
    { name: "Cumulative ranges", text: "Each index owns a range of the total as wide as its weight." },
    { name: "Binary search the draw", text: "Find the first prefix above the random number." },
  ],
};
