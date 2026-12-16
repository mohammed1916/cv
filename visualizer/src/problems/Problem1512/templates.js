// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count pairs as values arrive.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "a map of seen values" },
  { number: 447, title: "Number of Boomerangs", relation: 'similar_to', pattern: "counting equal values with a map" },
];

export const template = {
  category: "Hash table",
  pattern: "Count pairs as values arrive",
  templateName: "running-pair-count",
  title: "Number of Good Pairs",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Distinct pairs", text: "Count each distinct pair only once." },
    { name: "Formula", text: "Use the counts at the end with n choose two." },
  ],
  patterns: [
    { name: "Add the previous count", text: "A new value forms one pair for each earlier match." },
    { name: "Increment after", text: "Update the count after you add it to the total." },
  ],
};
