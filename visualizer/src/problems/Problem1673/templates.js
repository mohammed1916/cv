// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Pop while larger.
import { python } from './algorithm';

const SIMILAR = [
  { number: 402, title: "Remove K Digits", relation: 'similar_to', pattern: "stack that pops larger digits" },
  { number: 496, title: "Next Greater Element I", relation: 'similar_to', pattern: "monotonic stack" },
];

export const template = {
  category: "Monotonic Stack",
  pattern: "Pop while larger",
  templateName: 'problem1673-main',
  title: "Find the Most Competitive Subsequence",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Pop budget", text: "Track how many pops remain, given n and k." },
    { name: "Cap size", text: "Do not push beyond k items." },
  ],
  patterns: [
    { name: "Keep smaller", text: "Pop larger tail when allowed." },
    { name: "Remaining check", text: "Remaining items must be enough to refill." },
  ],
};
