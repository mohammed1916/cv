// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Best number per digit sum',
  templateName: 'approach-best-number-per-digit-sum',
  title: 'Max Sum of a Pair With Equal Sum of Digits',
  similarProblems: [
    { number: 1814, title: "Count Nice Pairs in an Array", relation: "similar_to", pattern: "hash by a derived key" },
    { number: 1, title: "Two Sum", relation: "similar_to", pattern: "look up a partner in a map while scanning" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Smallest sum", text: "To minimize the pair sum, keep the smallest per key instead." },
    { name: "More than two", text: "For triples, keep the top two numbers per key." },
  ],
  patterns: [
    { name: "Digit sum key", text: "Group numbers by digit sum." },
    { name: "Best partner", text: "Before storing a number, add it to the best earlier number in its group and update the answer." },
  ],
};
