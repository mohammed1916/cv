// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 941, title: "Valid Mountain Array", relation: 'similar_to', pattern: "check a rise then a fall" },
  { number: 1671, title: "Minimum Number of Removals to Make Mountain Array", relation: 'similar_to', pattern: "up and down tables per index" },
  { number: 162, title: "Find Peak Element", relation: 'similar_to', pattern: "locate a peak in an array" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Up and down run counts",
  templateName: "longest-mountain-in-array",
  title: "Longest Mountain in Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Table or two pointers", text: "Use two arrays or a single pass with run counters." },
    { name: "Peak condition", text: "A peak needs a rise before it and a fall after it." },
  ],
  patterns: [
    { name: "Up table", text: "Length of the rising run ending at each index." },
    { name: "Down table", text: "Length of the falling run starting at each index." },
  ],
};
