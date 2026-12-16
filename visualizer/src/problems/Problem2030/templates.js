// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Use a stack and pop while it is safe.
import { python } from './algorithm';

const SIMILAR = [
  { number: 316, title: "Remove Duplicate Letters", relation: 'similar_to', pattern: "smallest string by stack" },
  { number: 1673, title: "Find the Most Competitive Subsequence", relation: 'similar_to', pattern: "stack of size k" },
];

export const template = {
  category: "Monotonic stack",
  pattern: "Stack with a quota",
  templateName: "stack-with-quota",
  title: "Smallest subsequence with a letter",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Largest", text: "Pop smaller letters." },
    { name: "Several letters", text: "Track quotas." },
  ],
  patterns: [
    { name: "Pop if safe", text: "Pop only when enough remain." },
    { name: "Remaining count", text: "Track letters left." },
  ],
};
