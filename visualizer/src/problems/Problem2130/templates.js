// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find the largest sum of nodes that are equally far from the two ends of an even-length list.
import { python } from './algorithm';

const SIMILAR = [
  { number: 234, title: "Palindrome Linked List", relation: 'similar_to', pattern: "reverse half and compare" },
  { number: 876, title: "Middle of the Linked List", relation: 'similar_to', pattern: "slow and fast pointers" },
  { number: 143, title: "Reorder List", relation: 'similar_to', pattern: "split, reverse, merge" },
];

export const template = {
  category: "Linked list",
  pattern: "Middle, reverse, compare",
  templateName: "middle-reverse-pair",
  title: "Maximum Twin Sum of a Linked List",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Minimum twin", text: "Keep the minimum instead." },
    { name: "Odd length", text: "Skip the middle node." },
  ],
  patterns: [
    { name: "Fast and slow", text: "Find the middle in one pass." },
    { name: "Reverse half", text: "Reverse the second half to walk both ends forward." },
  ],
};
