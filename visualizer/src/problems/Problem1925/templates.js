// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Enumerate pairs.
import { python } from './algorithm';

const SIMILAR = [
  { number: 633, title: "Sum of Square Numbers", relation: 'similar_to', pattern: "sum of two squares" },
  { number: 279, title: "Perfect Squares", relation: 'similar_to', pattern: "square numbers" },
];

export const template = {
  category: "Math",
  pattern: "Enumerate pairs",
  templateName: 'problem1925-main',
  title: "Count Square Sum Triples",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Bound", text: "Change n." },
    { name: "Order", text: "Count unordered." },
  ],
  patterns: [
    { name: "Pair loops", text: "Two loops." },
    { name: "Perfect square check", text: "Integer square root." },
  ],
};
