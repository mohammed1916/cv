// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: alternating fill.
import { python } from './algorithm'

const SIMILAR = [
  { number: 621, title: "Task Scheduler", relation: 'similar_to', pattern: "same alternating fill idea" },
  { number: 358, title: "Rearrange String k Distance Apart", relation: 'similar_to', pattern: "same alternating fill idea" },
];

export const template = {
  category: "Greedy",
  pattern: "Alternating fill",
  templateName: "frequency-interleave",
  title: "Reorganize String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Gap size", text: "Increase the required distance between equal letters." },
    { name: "Heap or fill", text: "Use a max heap or fill even then odd slots." },
  ],
  patterns: [
    { name: "Frequency count", text: "The top count decides feasibility." },
    { name: "Even then odd", text: "Place the most common letter at even indexes first." },
  ],
};
