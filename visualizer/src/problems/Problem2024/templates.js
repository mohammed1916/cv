// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Slide a window and shrink when flips are too many.
import { python } from './algorithm';

const SIMILAR = [
  { number: 424, title: "Longest Repeating Character Replacement", relation: 'similar_to', pattern: "window with limited replacements" },
  { number: 1004, title: "Max Consecutive Ones III", relation: 'similar_to', pattern: "window with flips" },
];

export const template = {
  category: "Sliding window",
  pattern: "Window with limited flips",
  templateName: "flip-window",
  title: "Maximise exam confusion",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More letters", text: "Track the most common letter." },
    { name: "Return the window", text: "Return the range." },
  ],
  patterns: [
    { name: "Run both letters", text: "Try T and F." },
    { name: "Shrink on excess", text: "Shrink when flips exceed k." },
  ],
};
