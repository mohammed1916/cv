// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Decide whether a planet can absorb every asteroid in some order.
import { python } from './algorithm';

const SIMILAR = [
  { number: 455, title: "Assign Cookies", relation: 'similar_to', pattern: "sort and match smallest first" },
  { number: 1005, title: "Maximize Sum of Array After K Negations", relation: 'similar_to', pattern: "greedy over sorted values" },
  { number: 134, title: "Gas Station", relation: 'similar_to', pattern: "running balance that must stay non-negative" },
];

export const template = {
  category: "Greedy",
  pattern: "Sort and grow",
  templateName: "sorted-absorb",
  title: "Destroying Asteroids",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Lose mass", text: "Subtract instead of adding and check against zero." },
    { name: "Different order", text: "Choose the order your rule allows." },
  ],
  patterns: [
    { name: "Smallest first", text: "Take what you can beat first to grow." },
    { name: "Fail on first block", text: "Stop when the current item is too big." },
  ],
};
