// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Prefix sums and binary search",
  pattern: "Weighted pick then local pick",
  templateName: "weighted-pick-then-local-pick",
  title: "Random Point in Rectangles",
  similarProblems: [
    { number: 528, title: "Random Pick with Weight", relation: 'similar_to', pattern: "weighted pick then local pick" },
    { number: 710, title: "Random Pick with Blacklist", relation: 'similar_to', pattern: "weighted pick then local pick" },
  ],
  code: python,
  commonChanges: [
    { name: "Weights", text: "Weight each rectangle by its integer point count." },
    { name: "Point inside", text: "After choosing a rectangle, offset by a random number in each axis." },
  ],
  patterns: [
    { name: "Prefix sums", text: "Cumulative point counts let a random number select a rectangle." },
    { name: "Binary search", text: "Find the first prefix above the draw to locate the rectangle." },
  ],
};
