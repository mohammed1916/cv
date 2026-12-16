// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Insert one item at a time.
import { python } from './algorithm';

const SIMILAR = [
  { number: 62, title: "Unique Paths", relation: "similar_to", pattern: "counting by choosing positions" },
  { number: 96, title: "Unique Binary Search Trees", relation: "similar_to", pattern: "building a count from smaller cases" },
  { number: 1641, title: "Count Sorted Vowel Strings", relation: "similar_to", pattern: "counting arrangements by a closed formula" },
];

export const template = {
  category: "Combinatorial Counting",
  pattern: "Insert one item at a time",
  templateName: "insert-one-item-at-a-time",
  title: "Count All Valid Pickup and Delivery Options",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Modulo", text: "Reduce each product when the answer grows large." },
    { name: "Constraint", text: "Different ordering rules change the insertion factor." },
  ],
  patterns: [
    { name: "Insertion argument", text: "Each new pair multiplies the count by the number of valid slots." },
    { name: "Closed form", text: "The result is a product that needs no table." },
  ],
};
