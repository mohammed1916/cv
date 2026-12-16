// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Monotonic stack",
  pattern: "Pop larger if later",
  templateName: "problem1081-pop-larger-if-later",
  title: "Smallest subsequence of distinct characters",
  similarProblems: [
    { number: 316, title: "Remove Duplicate Letters", relation: 'similar_to', pattern: "same task" },
    { number: 402, title: "Remove K Digits", relation: 'similar_to', pattern: "stack that pops larger values" },
  ],
  code: python,
  commonChanges: [
    { name: "Last occurrence", text: "Store the last index of each letter." },
    { name: "In stack", text: "Skip letters already on the stack." },
  ],
  patterns: [
    { name: "Last index map", text: "Know whether a popped letter appears again." },
    { name: "Seen set", text: "Keep one copy of each letter." },
  ],
};
