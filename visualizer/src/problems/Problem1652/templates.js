// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Circular window.
import { python } from './algorithm';

const SIMILAR = [
  { number: 643, title: "Maximum Average Subarray I", relation: 'similar_to', pattern: "slide a fixed window" },
  { number: 1423, title: "Maximum Points You Can Obtain from Cards", relation: 'similar_to', pattern: "window that wraps across the ends" },
];

export const template = {
  category: "Sliding Window",
  pattern: "Circular window",
  templateName: 'problem1652-main',
  title: "Defuse the Bomb",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Direction", text: "Choose forward for positive k and backward for negative k." },
    { name: "Wrap", text: "Use index modulo n." },
  ],
  patterns: [
    { name: "Window sum update", text: "Add the new value and drop the old one." },
    { name: "Modular index", text: "Wrap indices around the ring." },
  ],
};
