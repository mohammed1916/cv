// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Loop with a remainder.
import { python } from './algorithm';

const SIMILAR = [
  { number: 258, title: "Add Digits", relation: 'similar_to', pattern: "repeated reduction until done" },
  { number: 1716, title: "Calculate Money in Leetcode Bank", relation: 'similar_to', pattern: "simulating a simple rule" },
];

export const template = {
  category: "Simulation",
  pattern: "Loop with a remainder",
  templateName: "exchange-loop",
  title: "Water Bottles",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Direct formula", text: "Use a closed formula with the exchange rate." },
    { name: "Cost to exchange", text: "Subtract a fee in each exchange." },
  ],
  patterns: [
    { name: "Carry the remainder", text: "Keep unused empties for the next round." },
    { name: "Stop when stuck", text: "End when fewer empties remain than the rate." },
  ],
};
