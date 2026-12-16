// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1512, title: "Number of Good Pairs", relation: "similar_to", pattern: "count index pairs that satisfy a simple test" },
  { number: 3164, title: "Find the Number of Good Pairs II", relation: "similar_to", pattern: "same rule with a faster divisor count" },
];

export const template = {
  category: 'Array',
  pattern: 'Check every pair',
  templateName: 'approach-check-every-pair',
  title: "Find the Number of Good Pairs I",
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: "Larger input", text: "For big inputs count divisor hits with a map instead of testing every pair." },
    { name: "Multiplier", text: "Test divisibility by the second value times k, as the statement defines." },
    { name: "Return pairs", text: "Collect the pairs instead of counting them when asked to list them." },
  ],
  patterns: [
    { name: "All pairs", text: "Every first-array item meets every second-array item once." },
    { name: "Divisibility test", text: "Count a pair when the remainder is zero." },
    { name: "No ordering rule", text: "Pairs are not restricted by index order, so there is no early exit." },
  ],
};
