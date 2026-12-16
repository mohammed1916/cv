import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Math",
  pattern: "Digit factorials and sorted digits",
  templateName: "digit-multiset-check",
  title: "Check digitorial permutation",
  similarProblems: [
    { number: 869, title: "Reordered Power of 2", relation: "similar_to", pattern: "compare the sorted digits of two numbers" },
    { number: 242, title: "Valid Anagram", relation: "similar_to", pattern: "two items are the same up to rearrangement" },
  ],
  code: python,
  commonChanges: [
    { name: "Other digit function", text: "Use digit squares or cubes instead of factorials for an Armstrong-style rule." },
    { name: "Leading zero rule", text: "Reject permutations with a leading zero by checking the sorted result." },
    { name: "Return the number", text: "Return the number found rather than a Boolean when asked." },
  ],
  patterns: [
    { name: "Sum, then compare digits", text: "Add the factorials of the digits and compare the sorted digits of the total with the sorted digits of n." },
    { name: "Precompute factorials", text: "Factorials of 0 to 9 can be built once." },
  ],
};
