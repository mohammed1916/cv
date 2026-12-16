// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Membership test for value plus one.
import { python } from './algorithm';

const SIMILAR = [
  { number: 217, title: "Contains Duplicate", relation: 'similar_to', pattern: "a set of seen values" },
  { number: 128, title: "Longest Consecutive Sequence", relation: 'similar_to', pattern: "looking up neighbours of a value in a set" },
];

export const template = {
  category: "Hash set",
  pattern: "Membership test for value plus one",
  templateName: "successor-in-set",
  title: "Counting Elements",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Predecessor", text: "Look up value minus one instead of value plus one." },
    { name: "Count distinct", text: "Iterate the set instead of the list to count each value once." },
  ],
  patterns: [
    { name: "Build then query", text: "Fill the set first, then query it for every element." },
    { name: "Constant lookup", text: "A set answers each membership question in constant time." },
  ],
};
