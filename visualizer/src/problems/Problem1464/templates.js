// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Top two values.
import { python } from './algorithm';

const SIMILAR = [
  { number: 628, title: "Maximum Product of Three Numbers", relation: 'similar_to', pattern: "extremes of the array" },
  { number: 152, title: "Maximum Product Subarray", relation: 'similar_to', pattern: "a product maximised over choices" },
  { number: 414, title: "Third Maximum Number", relation: 'similar_to', pattern: "top values by scan" },
];

export const template = {
  category: "Array",
  pattern: "Top two values",
  templateName: "top-two",
  title: "Maximum Product of Two Elements in an Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Three values", text: "Track the top three and the smallest two for negatives." },
    { name: "Sort instead", text: "Sort and read the last two values." },
  ],
  patterns: [
    { name: "One pass", text: "Keep a first and second maximum while scanning." },
    { name: "Subtract before", text: "Reduce each value by one before multiplying." },
  ],
};
