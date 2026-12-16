// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "make-array-zero-by-subtracting-equal-amounts",
  title: "Make Array Zero by Subtracting Equal Amounts",
  similarProblems: [
    { number: 217, title: "Contains Duplicate", relation: "similar_to", pattern: "a set of distinct values" },
    { number: 414, title: "Third Maximum Number", relation: "similar_to", pattern: "distinct values after removing duplicates" },
  ],
  code: python,
  commonChanges: [
    { name: "Zeros", text: "Zero entries never count, so skip them when building the set." },
    { name: "Cost per round", text: "If each round costs a different amount, multiply the number of distinct values by that cost." },
  ],
  patterns: [
    { name: "Distinct positives", text: "Each step clears exactly one distinct positive value." },
    { name: "Set size", text: "The answer is the number of distinct positive entries." },
  ],
};
