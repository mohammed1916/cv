import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "maximum-number-of-distinct-elements-after-operations",
  title: "Maximum Number of Distinct Elements After Operations",
  similarProblems: [
    { number: 2779, title: 'Maximum Beauty of an Array After Applying Operation', relation: 'similar_to', pattern: 'each value may shift within k' },
    { number: 1647, title: 'Minimum Deletions to Make Character Frequencies Unique', relation: 'similar_to', pattern: 'greedy assignment to the next free value' },
  ],
  code: python,
  commonChanges: [
    { name: 'Strict range', text: 'If a value must stay in a fixed range, clamp the assigned value before comparing.' },
    { name: 'Count of kept', text: 'Count the values that could not be given a new place to find the loss.' },
    { name: 'Per-value shift', text: 'Using a per-value shift only changes the lowest and highest allowed new values.' },
  ],
  patterns: [{ name: "Maximum Number of Distinct Elements After Operations", text: "Sort the values and give each one the smallest new value within k that is above the previous assignment." }],
};
