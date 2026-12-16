// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Use the largest count, avoid triples.
import { python } from './algorithm';

const SIMILAR = [
  { number: 767, title: "Reorganize String", relation: "similar_to", pattern: "greedy by counts with a heap" },
  { number: 984, title: "String Without AAA or BBB", relation: "similar_to", pattern: "build with a no-triple rule" },
  { number: 621, title: "Task Scheduler", relation: "similar_to", pattern: "arrange by counts with limits" },
];

export const template = {
  category: "Greedy Construction",
  pattern: "Use the largest count, avoid triples",
  templateName: "use-the-largest-count-avoid-triples",
  title: "Longest Happy String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Run limit", text: "Change how many repeats are allowed." },
    { name: "Letters", text: "Use more letters." },
  ],
  patterns: [
    { name: "Count order", text: "Use the biggest count first." },
    { name: "Block check", text: "Look at the last two letters." },
  ],
};
