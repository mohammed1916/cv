// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Parity split prefix.
import { python } from './algorithm';

const SIMILAR = [
  { number: 724, title: "Find Pivot Index", relation: 'similar_to', pattern: "equal left and right sums" },
  { number: 1991, title: "Find the Middle Index in Array", relation: 'similar_to', pattern: "balanced split by prefix" },
];

export const template = {
  category: "Prefix Sum",
  pattern: "Parity split prefix",
  templateName: 'problem1664-main',
  title: "Ways to Make a Fair Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Parity swap", text: "Swap the roles of odd and even sums after the removed index." },
    { name: "Single pass", text: "Compute totals first, then walk once." },
  ],
  patterns: [
    { name: "Left plus flipped right", text: "Combine prefix and suffix totals." },
    { name: "Running totals", text: "Keep two sums per parity." },
  ],
};
