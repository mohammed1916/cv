// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Hashing",
  pattern: "Normalize and count",
  templateName: "problem1128-normalize-and-count",
  title: "Number of equivalent domino pairs",
  similarProblems: [
    { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "count with a hash map" },
    { number: 447, title: "Number of Boomerangs", relation: 'similar_to', pattern: "count pairs by a key" },
  ],
  code: python,
  commonChanges: [
    { name: "Key", text: "Sort the pair or encode it as ten times a plus b." },
    { name: "Pairs", text: "Add the current count before incrementing." },
  ],
  patterns: [
    { name: "Normalize", text: "Put the smaller value first." },
    { name: "Running count", text: "Add the count seen so far to the answer." },
  ],
};
