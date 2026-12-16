// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: XOR chain.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1486, title: "XOR Operation in an Array", relation: 'similar_to', pattern: "XOR over values" },
  { number: 136, title: "Single Number", relation: 'similar_to', pattern: "XOR cancellation" },
];

export const template = {
  category: "Bit Manipulation",
  pattern: "XOR chain",
  templateName: 'problem1720-main',
  title: "Decode XORed Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Start", text: "Change the known first value." },
    { name: "Result", text: "Output a running XOR." },
  ],
  patterns: [
    { name: "XOR undo", text: "Applying twice cancels." },
    { name: "Running chain", text: "Each answer uses the last." },
  ],
};
