// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 162, title: "Find Peak Element", relation: 'similar_to', pattern: "move toward the rising side" },
  { number: 1095, title: "Find in Mountain Array", relation: 'similar_to', pattern: "binary search on a mountain" },
  { number: 941, title: "Valid Mountain Array", relation: 'similar_to', pattern: "check the shape of an array" },
];

export const template = {
  category: "Binary search",
  pattern: "Peak finding",
  templateName: "peak-index-in-a-mountain-array",
  title: "Peak Index in a Mountain Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Compare side", text: "Compare with the right neighbour to know which side holds the peak." },
    { name: "Window ends", text: "Keep mid inside the window so it never reads outside." },
  ],
  patterns: [
    { name: "Rising or falling", text: "If the value is smaller than its right neighbour, the peak is to the right." },
    { name: "Shrink window", text: "Move the right end to mid when falling." },
  ],
};
