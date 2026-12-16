// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Change the fewest values so even positions share one value and odd positions share a different one.
import { python } from './algorithm';

const SIMILAR = [
  { number: 169, title: "Majority Element", relation: 'similar_to', pattern: "most frequent value" },
  { number: 347, title: "Top K Frequent Elements", relation: 'similar_to', pattern: "frequent values" },
  { number: 1636, title: "Sort Array by Increasing Frequency", relation: 'similar_to', pattern: "frequency counts" },
];

export const template = {
  category: "Frequency count",
  pattern: "Top two per class",
  templateName: "top-two-counts",
  title: "Minimum Operations to Make the Array Alternating",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More classes", text: "Add classes with top-k counts." },
    { name: "Same value allowed", text: "Drop the difference rule." },
  ],
  patterns: [
    { name: "Two counters", text: "One count table per class." },
    { name: "Top two choices", text: "Keep the two most frequent values." },
  ],
};
