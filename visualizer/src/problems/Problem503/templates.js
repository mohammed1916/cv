// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Monotonic stack",
  pattern: "Circular next greater",
  templateName: "circular-next-greater",
  title: "Next Greater Element II",
  similarProblems: [
    { number: 496, title: "Next Greater Element I", relation: 'similar_to', pattern: "circular next greater" },
    { number: 739, title: "Daily Temperatures", relation: 'similar_to', pattern: "circular next greater" },
    { number: 901, title: "Online Stock Span", relation: 'similar_to', pattern: "circular next greater" },
  ],
  code: python,
  commonChanges: [
    { name: "Wrap rule", text: "Use index modulo length for the second pass." },
    { name: "Direction", text: "Scan from the right with a stack for the same result." },
  ],
  patterns: [
    { name: "Two passes", text: "The second pass lets late elements find greater values from the start." },
    { name: "Push only once", text: "Push indexes in the first pass only, to avoid duplicate answers." },
  ],
};
