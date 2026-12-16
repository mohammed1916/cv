// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: largest versus runner-up.
import { python } from './algorithm'

const SIMILAR = [
  { number: 414, title: "Third Maximum Number", relation: 'similar_to', pattern: "same largest versus runner-up idea" },
  { number: 215, title: "Kth Largest Element in an Array", relation: 'similar_to', pattern: "same largest versus runner-up idea" },
];

export const template = {
  category: "Array scan",
  pattern: "Largest versus runner-up",
  templateName: "top-two-compare",
  title: "Largest Number At Least Twice of Others",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Factor", text: "Change the multiplier from two to another number." },
    { name: "Return", text: "Give the index or the value." },
  ],
  patterns: [
    { name: "Track two maxima", text: "One pass keeps the best and the second best." },
    { name: "Compare to second only", text: "The runner-up is the tightest competitor." },
  ],
};
