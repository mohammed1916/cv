// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "minimum-addition-to-make-integer-beautiful",
  title: "Minimum Addition to Make Integer Beautiful",
  similarProblems: [
    { number: 402, title: "Remove K Digits", relation: "similar_to", pattern: "digit-wise greedy" },
    { number: 556, title: "Next Greater Element III", relation: "similar_to", pattern: "minimal change to digits" },
  ],
  code: python,
  commonChanges: [
    { name: "Digit sum target", text: "Change the target digit sum." },
    { name: "Another base", text: "Round up in another base." },
  ],
  patterns: [
    { name: "Round up", text: "Round up to the next multiple of 10^i." },
    { name: "Check sum", text: "Stop when the digit sum is at most target." },
  ],
};
