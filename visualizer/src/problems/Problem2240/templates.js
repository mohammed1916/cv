// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 322, title: "Coin Change", relation: 'similar_to', pattern: "count ways to spend a total" },
  { number: 518, title: "Coin Change II", relation: 'similar_to', pattern: "count combinations of coin values" },
  { number: 377, title: "Combination Sum IV", relation: 'similar_to', pattern: "count ways to reach a total" },
];

export const template = {
  category: "Math",
  pattern: "Loop on one item and divide for the other",
  templateName: "number-of-ways-to-buy-pens-and-pencils",
  title: "Number of Ways to Buy Pens and Pencils",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More item types", text: "More types need a table over totals." },
    { name: "Must buy", text: "Subtract the empty purchase if buying nothing is not allowed." },
  ],
  patterns: [
    { name: "Fix one count", text: "For each count of the first item, divide the leftover." },
    { name: "Plus one", text: "Each leftover allows zero up to the maximum, so add one." },
  ],
};
