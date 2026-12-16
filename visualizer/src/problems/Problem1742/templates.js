// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Count by key.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1281, title: "Subtract the Product and Sum of Digits of an Integer", relation: 'similar_to', pattern: "digit work" },
  { number: 202, title: "Happy Number", relation: 'similar_to', pattern: "digit sums" },
];

export const template = {
  category: "Hash Table",
  pattern: "Count by key",
  templateName: 'problem1742-main',
  title: "Maximum Number of Balls in a Box",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Key", text: "Change digit sum to another key." },
    { name: "Result", text: "Return the box." },
  ],
  patterns: [
    { name: "Digit sum key", text: "Group by it." },
    { name: "Max count", text: "Largest bucket." },
  ],
};
