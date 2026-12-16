// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Rearrange the digits of a number into the smallest value without a leading zero, keeping the sign.
import { python } from './algorithm';

const SIMILAR = [
  { number: 179, title: "Largest Number", relation: 'similar_to', pattern: "order digits for an extreme" },
  { number: 402, title: "Remove K Digits", relation: 'similar_to', pattern: "shape the smallest number" },
  { number: 670, title: "Maximum Swap", relation: 'similar_to', pattern: "swap digits for an extreme value" },
];

export const template = {
  category: "Greedy",
  pattern: "Sort digits and fix the front",
  templateName: "sort-digits-front",
  title: "Smallest Value of the Rearranged Number",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Largest value", text: "Reverse the sort direction." },
    { name: "Fixed digits", text: "Keep some positions locked." },
  ],
  patterns: [
    { name: "Sort digits", text: "Sort ascending for positive, descending for negative." },
    { name: "Fix leading zero", text: "Swap the first non-zero digit to the front." },
  ],
};
