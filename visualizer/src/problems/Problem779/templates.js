// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: follow the parent.
import { python } from './algorithm'

const SIMILAR = [
  { number: 22, title: "Generate Parentheses", relation: 'similar_to', pattern: "same follow the parent idea" },
  { number: 1545, title: "Find Kth Bit in Nth Binary String", relation: 'similar_to', pattern: "same follow the parent idea" },
];

export const template = {
  category: "Recursion",
  pattern: "Follow the parent",
  templateName: "parent-flip-recursion",
  title: "K-th Symbol in Grammar",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Parent index", text: "Parent of k is half of k rounded up." },
    { name: "Closed form", text: "Count the one bits of the position minus one." },
  ],
  patterns: [
    { name: "Flip on odd child", text: "Even positions flip, odd positions copy." },
    { name: "Depth", text: "At most n steps." },
  ],
};
