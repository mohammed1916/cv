// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: "Greedy cut on the first repeated letter",
  templateName: 'optimal-partition-of-string',
  title: 'Optimal Partition of String',
  similarProblems: [
    { number: 763, title: "Partition Labels", relation: "similar_to", pattern: "greedy cut when a rule would break" },
    { number: 3, title: "Longest Substring Without Repeating Characters", relation: "similar_to", pattern: "track letters seen in the current piece" },
  ],
  code: python,
  commonChanges: [
    { name: "Duplicates allowed twice", text: "If a letter may appear twice, use counts instead of a set." },
    { name: "Return pieces", text: "Store each piece instead of counting." },
  ],
  patterns: [
    { name: "Set of current", text: "Keep a set for the current piece." },
    { name: "Cut on repeat", text: "When a letter is already in the set, start a new piece with it." },
  ],
};
