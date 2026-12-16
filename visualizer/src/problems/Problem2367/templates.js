// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Hash set lookup",
  templateName: "number-of-arithmetic-triplets",
  title: "Number of Arithmetic Triplets",
  similarProblems: [
    { number: 2006, title: "Count Number of Pairs With Absolute Difference K", relation: "similar_to", pattern: "look up value plus a fixed offset in a hash set" },
    { number: 532, title: "K-diff Pairs in an Array", relation: "similar_to", pattern: "test for a partner at a fixed offset" },
  ],
  code: python,
  commonChanges: [
    { name: "Longer chain", text: "For a chain of more than three, check one more offset in the same lookup." },
    { name: "Not sorted", text: "If the input is unsorted, a set still works but ordering must be enforced separately." },
  ],
  patterns: [
    { name: "Set of values", text: "Build a set of all values once." },
    { name: "Check both partners", text: "For each value, test value plus d and value plus two d." },
  ],
};
