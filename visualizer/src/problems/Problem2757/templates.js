import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "generate-circular-array-values",
  title: "Generate Circular Array Values",
  similarProblems: [
    { number: 2649, title: 'Nested Array Generator', relation: 'similar_to', pattern: 'a generator that yields values on demand' },
    { number: 2777, title: 'Date Range Generator', relation: 'similar_to', pattern: 'a generator that advances by a step each call' },
  ],
  code: python,
  commonChanges: [
    { name: 'No wrap-around', text: 'Clamp the position at the two ends instead of wrapping, by replacing the remainder with a min and max.' },
    { name: 'Fixed step', text: 'Use one constant jump instead of a new signed jump sent into each call.' },
  ],
  patterns: [{ name: "Generate Circular Array Values", text: "Build a generator that first yields arr[startIndex], then accepts a signed jump on every later call, moves that far around the array treated as a ring, and yields the value it lands on." }],
};
