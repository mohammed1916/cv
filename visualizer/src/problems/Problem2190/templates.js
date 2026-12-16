// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find the value that most often appears right after a given key.
import { python } from './algorithm';

const SIMILAR = [
  { number: 347, title: "Top K Frequent Elements", relation: 'similar_to', pattern: "count and choose the most frequent" },
  { number: 169, title: "Majority Element", relation: 'similar_to', pattern: "most frequent value" },
  { number: 1636, title: "Sort Array by Increasing Frequency", relation: 'similar_to', pattern: "frequency counting" },
];

export const template = {
  category: "Hash table",
  pattern: "Counts of followers",
  templateName: "follower-counts",
  title: "Most Frequent Number Following Key In an Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Previous value", text: "Count the value before the key." },
    { name: "Top k", text: "Return the k most frequent followers." },
  ],
  patterns: [
    { name: "Pair scan", text: "Look at index i and i plus one together." },
    { name: "Frequency table", text: "Count each follower." },
  ],
};
