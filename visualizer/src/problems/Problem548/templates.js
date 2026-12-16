// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Prefix sums and hashing",
  pattern: "Middle cut with a set of sums",
  templateName: "middle-cut-with-a-set-of-sums",
  title: "Split Array with Equal Sum",
  similarProblems: [
    { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "middle cut with a set of sums" },
    { number: 724, title: "Find Pivot Index", relation: 'similar_to', pattern: "middle cut with a set of sums" },
  ],
  code: python,
  commonChanges: [
    { name: "Parts", text: "Change the number of parts and the nested loops follow." },
    { name: "Cut positions", text: "Cuts must leave at least one element in between." },
  ],
  patterns: [
    { name: "Prefix array", text: "Every part sum is a difference of prefix values." },
    { name: "Set of left sums", text: "Store sums that work on the left, then test the right." },
  ],
};
