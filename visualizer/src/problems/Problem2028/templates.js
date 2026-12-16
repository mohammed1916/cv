// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Compute the needed total and spread it across rolls.
import { python } from './algorithm';

const SIMILAR = [
  { number: 643, title: "Maximum Average Subarray I", relation: 'similar_to', pattern: "averages of values" },
  { number: 1262, title: "Greatest Sum Divisible by Three", relation: 'similar_to', pattern: "totals under constraints" },
];

export const template = {
  category: "Math",
  pattern: "Distribute a total",
  templateName: "distribute-total",
  title: "Missing observations",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other range", text: "Change the die." },
    { name: "Check only", text: "Return a boolean." },
  ],
  patterns: [
    { name: "Range check", text: "Total must be between n and 6n." },
    { name: "Even spread", text: "Divide and give the remainder." },
  ],
};
