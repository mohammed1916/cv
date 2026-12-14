// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "String",
  pattern: "Greedy by bit counts",
  templateName: "maximum-bitwise-xor-after-rearrangement",
  title: "Maximum Bitwise XOR After Rearrangement",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Greedy by bit counts", text: "Give each bit of s the target that yields a 1 in the XOR when one is available." },
  ],
};
