// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Sliding window",
  pattern: "Window with a zero budget",
  templateName: "window-with-a-zero-budget",
  title: "Max Consecutive Ones II",
  similarProblems: [
    { number: 485, title: "Max Consecutive Ones", relation: 'similar_to', pattern: "window with a zero budget" },
    { number: 1004, title: "Max Consecutive Ones III", relation: 'similar_to', pattern: "window with a zero budget" },
  ],
  code: python,
  commonChanges: [
    { name: "Flip budget", text: "Raise the allowed zero count from one to k." },
    { name: "Counting rule", text: "Track the zero count in the window instead of positions." },
  ],
  patterns: [
    { name: "Shrink when over budget", text: "Move the left edge forward until the window has at most one zero." },
    { name: "Keep the best width", text: "Record the window length after each right-edge step." },
  ],
};
