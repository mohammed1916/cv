// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Apply each operation to a running value.
import { python } from './algorithm';

const SIMILAR = [
  { number: 150, title: "Evaluate Reverse Polish Notation", relation: 'similar_to', pattern: "steps on a running value" },
  { number: 227, title: "Basic Calculator II", relation: 'similar_to', pattern: "evaluate a list of operations" },
];

export const template = {
  category: "Simulation",
  pattern: "Running total",
  templateName: "running-total",
  title: "Final value after operations",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More operations", text: "Add new operation forms." },
    { name: "Multiple variables", text: "Keep one value per name." },
  ],
  patterns: [
    { name: "Sign rule", text: "Plus adds one, minus subtracts one." },
    { name: "One pass", text: "Process in order." },
  ],
};
