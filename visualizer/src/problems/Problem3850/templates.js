import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Dynamic Programming",
  pattern: "Reachable-state counting",
  templateName: "count-sequences-dp",
  title: "Count sequences to K",
  similarProblems: [
    { number: 494, title: "Target Sum", relation: "similar_to", pattern: "count ways to reach a target by choosing an operation per element" },
    { number: 416, title: "Partition Equal Subset Sum", relation: "similar_to", pattern: "DP over reachable values, element by element" },
  ],
  code: python,
  commonChanges: [
    { name: "Different operations", text: "Change multiply, divide or skip to the statement operations and update the transition tuple." },
    { name: "Counting modulo", text: "Add a modulus when counts grow large." },
    { name: "Value cap", text: "Drop states that can never reach k, such as numerators that already exceed it." },
  ],
  patterns: [
    { name: "Fraction as state", text: "Store a reduced fraction p/q so that equal values merge." },
    { name: "Count per state", text: "Each state keeps the number of ways to reach it; the answer is the count for k/1." },
  ],
};
