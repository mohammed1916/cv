// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 948, title: "Bag of Tokens", relation: "similar_to", pattern: "trade at both ends of a sorted list" },
  { number: 881, title: "Boats to Save People", relation: "similar_to", pattern: "two pointers over sorted values" },
];

export const template = {
  category: "Array",
  pattern: "Greedy with two pointers",
  templateName: "maximum-points-after-enemy-battles",
  title: "Maximum Points After Enemy Battles",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Gain rule", text: "Change how much energy is gained or the points awarded per trade." },
    { name: "Order", text: "Sorting enemies makes the smallest cost the cheapest point and the largest the best energy." },
    { name: "Stop", text: "Stop when no point can be gained and no energy can be traded." },
  ],
  patterns: [
    { name: "Sort and two pointers", text: "Sort enemy energies, spend on the smallest, and trade a point for the largest to refill." },
    { name: "Greedy order", text: "Always take points while possible, and refill from the largest when stuck." },
  ],
};
