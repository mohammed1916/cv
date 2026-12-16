// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: count then cut.
import { python } from './algorithm'

const SIMILAR = [
  { number: 61, title: "Rotate List", relation: 'similar_to', pattern: "same count then cut idea" },
  { number: 328, title: "Odd Even Linked List", relation: 'similar_to', pattern: "same count then cut idea" },
];

export const template = {
  category: "Linked list",
  pattern: "Count then cut",
  templateName: "list-split-by-size",
  title: "Split Linked List in Parts",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Part sizes", text: "Each part gets the quotient, and the first remainder parts get one more." },
    { name: "Cutting", text: "Detach by setting the tail next pointer to nothing." },
  ],
  patterns: [
    { name: "Measure then split", text: "One pass for length, a second pass to cut." },
    { name: "Even distribution", text: "Spread the remainder over the earliest parts." },
  ],
};
