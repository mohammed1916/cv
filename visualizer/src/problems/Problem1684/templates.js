// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Set membership test.
import { python } from './algorithm';

const SIMILAR = [
  { number: 383, title: "Ransom Note", relation: 'similar_to', pattern: "check letters against a source" },
  { number: 1160, title: "Find Words That Can Be Formed by Characters", relation: 'similar_to', pattern: "test words against a letter set" },
];

export const template = {
  category: "Hash Table",
  pattern: "Set membership test",
  templateName: 'problem1684-main',
  title: "Count the Number of Consistent Strings",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Test", text: "Use count arrays instead of sets for multiplicity." },
    { name: "Bitmask", text: "Use a 26 bit mask." },
  ],
  patterns: [
    { name: "All letters allowed", text: "A word passes only when every letter is in the set." },
    { name: "Count passes", text: "Sum the passes." },
  ],
};
