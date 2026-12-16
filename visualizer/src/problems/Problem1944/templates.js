// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Use a stack of taller candidates and pop the shorter ones.
import { python } from './algorithm';

const SIMILAR = [
  { number: 739, title: "Daily Temperatures", relation: 'similar_to', pattern: "stack of candidates to the right" },
  { number: 496, title: "Next Greater Element I", relation: 'similar_to', pattern: "next taller value by stack" },
];

export const template = {
  category: "Monotonic stack",
  pattern: "Right-to-left decreasing stack",
  templateName: "monotonic-stack-visible",
  title: "Visible people in a queue",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Left side", text: "Scan the other way to count people seen on the left." },
    { name: "Equal heights", text: "Decide whether an equal height blocks the view; the pop test changes." },
  ],
  patterns: [
    { name: "Pop while shorter", text: "Each popped person is one seen person." },
    { name: "Add the blocker", text: "The first taller person stays visible." },
  ],
};
