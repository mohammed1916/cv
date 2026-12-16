import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Math",
  pattern: "Parity with a smaller helper",
  templateName: "parity-two-targets",
  title: "Construct uniform parity array II",
  similarProblems: [
    { number: 3875, title: "Construct Uniform Parity Array I", relation: "variation_of", pattern: "same task without the smaller-value restriction" },
    { number: 922, title: "Sort Array By Parity II", relation: "similar_to", pattern: "work with the parity of array values" },
  ],
  code: python,
  commonChanges: [
    { name: "Drop the restriction", text: "Allow any other value as the subtrahend and the first version results." },
    { name: "Largest instead of smallest", text: "Use the largest odd or even value as the helper for the mirrored rule." },
    { name: "Several rounds", text: "If operations may repeat, previously changed values can serve as helpers." },
  ],
  patterns: [
    { name: "Compare the smallest odd and even", text: "Only the smallest odd value can fix an even value, so compare it with the smallest even one." },
    { name: "Edge cases", text: "If all values share a parity, the answer is yes with no change." },
  ],
};
