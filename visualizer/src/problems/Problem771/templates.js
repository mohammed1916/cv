// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: set membership.
import { python } from './algorithm'

const SIMILAR = [
  { number: 383, title: "Ransom Note", relation: 'similar_to', pattern: "same set membership idea" },
  { number: 387, title: "First Unique Character in a String", relation: 'similar_to', pattern: "same set membership idea" },
];

export const template = {
  category: "Hashing",
  pattern: "Set membership",
  templateName: "set-count-members",
  title: "Jewels and Stones",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Counting", text: "Sum counts instead of membership." },
    { name: "Data structure", text: "Use a set or a boolean array." },
  ],
  patterns: [
    { name: "Build set once", text: "Test each stone in constant time." },
    { name: "Single pass", text: "One scan over the stones." },
  ],
};
