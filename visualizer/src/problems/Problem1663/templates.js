// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Fill from the back.
import { python } from './algorithm';

const SIMILAR = [
  { number: 402, title: "Remove K Digits", relation: 'similar_to', pattern: "greedy for smallest lexicographic result" },
  { number: 316, title: "Remove Duplicate Letters", relation: 'similar_to', pattern: "lexicographic greedy" },
];

export const template = {
  category: "Greedy",
  pattern: "Fill from the back",
  templateName: 'problem1663-main',
  title: "Smallest String With A Given Numeric Value",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Fill direction", text: "Place large values at the end to keep early letters small." },
    { name: "Cap", text: "Cap each letter at z." },
  ],
  patterns: [
    { name: "Reserve for the rest", text: "Subtract one per earlier slot." },
    { name: "Take the maximum", text: "Use min(26, remaining)." },
  ],
};
