import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Checked against the folder: any odd value in the list can serve as the subtrahend, so the method reduces to a parity test.
export const template = {
  category: "Math",
  pattern: "Parity of a difference",
  templateName: "parity-smaller-group",
  title: "Construct uniform parity array I",
  similarProblems: [
    { number: 922, title: "Sort Array By Parity II", relation: "similar_to", pattern: "work with the parity of array values" },
    { number: 2549, title: "Count Distinct Numbers on Board", relation: "similar_to", pattern: "reason about what an operation can reach" },
  ],
  code: python,
  commonChanges: [
    { name: "Strictly smaller subtrahend", text: "Require the subtracted value to be smaller, as in the harder version." },
    { name: "Target parity chosen", text: "Pick odd or even as the shared parity and test both." },
    { name: "Sum or XOR", text: "Replace the difference with another operation and recheck the parity effect." },
  ],
  patterns: [
    { name: "One odd value rescues evens", text: "With an odd value present, subtracting it from each even value makes that value odd, so every value ends odd." },
    { name: "All same parity", text: "If every value has the same parity, nothing needs changing." },
  ],
};
