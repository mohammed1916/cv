// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Compare each item with the maximum.
import { python } from './algorithm';

const SIMILAR = [
  { number: 414, title: "Third Maximum Number", relation: 'similar_to', pattern: "tracking the largest values of an array" },
  { number: 1672, title: "Richest Customer Wealth", relation: 'similar_to', pattern: "a maximum taken over row totals" },
];

export const template = {
  category: "Array",
  pattern: "Compare each item with the maximum",
  templateName: "compare-to-max",
  title: "Kids With the Greatest Number of Candies",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Strict win", text: "Use a strict comparison to require beating the maximum." },
    { name: "Shared extra", text: "Spend a limited budget across children instead of giving all at once." },
  ],
  patterns: [
    { name: "Precompute the maximum", text: "One pass finds the target before the comparison pass." },
    { name: "Boolean result", text: "Each position records one yes or no answer." },
  ],
};
