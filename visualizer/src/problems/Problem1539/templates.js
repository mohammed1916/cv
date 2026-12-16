// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Missing count before an index.
import { python } from './algorithm';

const SIMILAR = [
  { number: 268, title: "Missing Number", relation: 'similar_to', pattern: "comparing values to positions" },
  { number: 41, title: "First Missing Positive", relation: 'similar_to', pattern: "finding missing positives" },
  { number: 704, title: "Binary Search", relation: 'similar_to', pattern: "search on a sorted array" },
];

export const template = {
  category: "Binary search",
  pattern: "Missing count before an index",
  templateName: "missing-before-index",
  title: "Kth Missing Positive Number",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Binary search", text: "Search the missing count for logarithmic time." },
    { name: "Other start", text: "Count missing values from a nonzero start." },
  ],
  patterns: [
    { name: "Value minus position", text: "The gap count before an index is a simple difference." },
    { name: "Locate the gap", text: "Find the first index where the missing count reaches k." },
  ],
};
