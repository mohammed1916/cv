// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1658, title: "Minimum Operations to Reduce X to Zero", relation: 'similar_to', pattern: "take items from the ends of a list" },
  { number: 1423, title: "Maximum Points You Can Obtain from Cards", relation: 'similar_to', pattern: "pick from the ends within a budget" },
  { number: 2038, title: "Remove Colored Pieces if Both Neighbors are the Same Color", relation: 'similar_to', pattern: "reason about forced moves by case" },
];

export const template = {
  category: "Greedy",
  pattern: "Case analysis on k",
  templateName: "maximize-the-topmost-element-after-k-moves",
  title: "Maximize the Topmost Element After K Moves",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Exact move count", text: "Exactly k moves forces a wasted pair when k is odd and only one item exists." },
    { name: "Different ends", text: "Taking from either end changes which indices are candidates." },
  ],
  patterns: [
    { name: "Remove then restore", text: "A removed top can be put back, so the best of the first k-1 items or item k competes." },
    { name: "Edge cases", text: "One item with odd k ends empty." },
  ],
};
