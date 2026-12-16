// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Stack with lazy updates.
import { python } from './algorithm';

const SIMILAR = [
  { number: 155, title: "Min Stack", relation: "similar_to", pattern: "extra data stored beside each slot" },
  { number: 232, title: "Implement Queue using Stacks", relation: "similar_to", pattern: "one structure built from another" },
  { number: 716, title: "Max Stack", relation: "similar_to", pattern: "a stack with extra queries" },
];

export const template = {
  category: "Design",
  pattern: "Stack with lazy updates",
  templateName: "stack-with-lazy-updates",
  title: "Design a Stack With Increment Operation",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Increment range", text: "Change which end of the stack is increased." },
    { name: "Bound", text: "Remove the maximum size for an unbounded stack." },
  ],
  patterns: [
    { name: "Lazy value", text: "Postpone work until the entry is popped." },
    { name: "Carry down", text: "Pass the lazy add to the entry below." },
  ],
};
