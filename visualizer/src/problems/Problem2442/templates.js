// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Set of numbers and reversals',
  templateName: 'approach-set-of-numbers-and-reversals',
  title: 'Count Number of Distinct Integers After Reverse Operations',
  similarProblems: [
    { number: 7, title: "Reverse Integer", relation: "similar_to", pattern: "reverse digits" },
    { number: 1814, title: "Count Nice Pairs in an Array", relation: "similar_to", pattern: "use a value and its reversal as keys" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Leading zeros", text: "Leading zeros are dropped in the reversal." },
    { name: "Other transform", text: "Replace the reversal by another digit transform." },
  ],
  patterns: [
    { name: "Add both", text: "Add each number and its reverse to a set." },
    { name: "Size of set", text: "The set size is the answer." },
  ],
};
