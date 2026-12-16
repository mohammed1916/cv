// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Seen-set with a partner check.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "look up the partner of each value" },
  { number: 217, title: "Contains Duplicate", relation: "similar_to", pattern: "seen-set membership" },
  { number: 219, title: "Contains Duplicate II", relation: "similar_to", pattern: "seen-set with an extra condition" },
];

export const template = {
  category: "Hash Lookup",
  pattern: "Seen-set with a partner check",
  templateName: "seen-set-with-a-partner-check",
  title: "Check If N and Its Double Exist",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Relation", text: "Change the partner from double to another function of the value." },
    { name: "Return", text: "Return the pair instead of a yes or no." },
  ],
  patterns: [
    { name: "Check both directions", text: "Test the double and the half, since either may arrive first." },
    { name: "Zero special case", text: "A value equal to its own double needs two occurrences." },
  ],
};
