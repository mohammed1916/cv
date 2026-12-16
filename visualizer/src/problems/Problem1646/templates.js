// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Build by rule.
import { python } from './algorithm';

const SIMILAR = [
  { number: 509, title: "Fibonacci Number", relation: 'similar_to', pattern: "array built from earlier values" },
  { number: 1137, title: "N-th Tribonacci Number", relation: 'similar_to', pattern: "sequence from fixed earlier terms" },
];

export const template = {
  category: "Simulation",
  pattern: "Build by rule",
  templateName: 'problem1646-main',
  title: "Get Maximum in Generated Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Rule change", text: "Replace the index rule with another recurrence." },
    { name: "Memory", text: "Store only the last values when the rule uses recent terms." },
  ],
  patterns: [
    { name: "Fill by index", text: "Each cell reads earlier cells." },
    { name: "Track the max", text: "Update the best on each new value." },
  ],
};
