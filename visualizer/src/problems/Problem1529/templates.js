// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count value changes.
import { python } from './algorithm';

const SIMILAR = [
  { number: 995, title: "Minimum Number of K Consecutive Bit Flips", relation: 'similar_to', pattern: "flips applied from a position" },
  { number: 926, title: "Flip String to Monotone Increasing", relation: 'similar_to', pattern: "changes along a binary string" },
];

export const template = {
  category: "Greedy",
  pattern: "Count value changes",
  templateName: "count-changes",
  title: "Minimum Suffix Flips",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Window flips", text: "Flip a fixed window instead of the whole suffix." },
    { name: "Other start", text: "Start from ones for the opposite initial state." },
  ],
  patterns: [
    { name: "Track the current state", text: "Compare each bit with the state the flips have made." },
    { name: "Count changes", text: "Every change in the target needs one flip." },
  ],
};
