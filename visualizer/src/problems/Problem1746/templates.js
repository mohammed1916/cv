// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Kadane with a flag.
import { python } from './algorithm';

const SIMILAR = [
  { number: 53, title: "Maximum Subarray", relation: 'similar_to', pattern: "Kadane" },
  { number: 1186, title: "Maximum Subarray Sum with One Deletion", relation: 'similar_to', pattern: "Kadane with one special element" },
];

export const template = {
  category: "Dynamic Programming",
  pattern: "Kadane with a flag",
  templateName: 'problem1746-main',
  title: "Maximum Subarray Sum After One Operation",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Operation", text: "Change squared to deleted." },
    { name: "State", text: "Add another flag." },
  ],
  patterns: [
    { name: "Two states", text: "Used or unused." },
    { name: "Reset", text: "Restart at a value." },
  ],
};
