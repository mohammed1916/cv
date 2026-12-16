// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sum of positive rises.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1094, title: "Car Pooling", relation: 'similar_to', pattern: "changes tracked between positions" },
  { number: 370, title: "Range Addition", relation: 'similar_to', pattern: "range updates as boundary changes" },
  { number: 135, title: "Candy", relation: 'similar_to', pattern: "a local comparison with a neighbour" },
];

export const template = {
  category: "Greedy",
  pattern: "Sum of positive rises",
  templateName: "positive-rises",
  title: "Minimum Number of Increments on Subarrays to Form a Target Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Decrements", text: "Count the falls as well for both up and down moves." },
    { name: "Other start", text: "Start from a nonzero array and use differences." },
  ],
  patterns: [
    { name: "Rises only", text: "Only an increase needs a new range." },
    { name: "Left to right", text: "One pass compares each value with the previous one." },
  ],
};
