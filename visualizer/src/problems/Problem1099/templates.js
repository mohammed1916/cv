// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Two pointers",
  pattern: "Sorted pair under limit",
  templateName: "problem1099-sorted-pair-under-limit",
  title: "Two sum less than K",
  similarProblems: [
    { number: 167, title: "Two Sum II - Input Array Is Sorted", relation: 'similar_to', pattern: "two pointers on a sorted array" },
    { number: 16, title: "3Sum Closest", relation: 'similar_to', pattern: "closest sum with two pointers" },
  ],
  code: python,
  commonChanges: [
    { name: "Closest", text: "Track the best sum under the limit." },
    { name: "No pair", text: "Return minus one if none fits." },
  ],
  patterns: [
    { name: "Sort first", text: "Sorting enables the pointer moves." },
    { name: "Move by sum", text: "Shrink the right if too big, else move left." },
  ],
};
