// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "String two pointers",
  pattern: "Block-wise reversal",
  templateName: "block-wise-reversal",
  title: "Reverse String II",
  similarProblems: [
    { number: 344, title: "Reverse String", relation: 'similar_to', pattern: "block-wise reversal" },
    { number: 557, title: "Reverse Words in a String III", relation: 'similar_to', pattern: "block-wise reversal" },
    { number: 151, title: "Reverse Words in a String", relation: 'similar_to', pattern: "block-wise reversal" },
  ],
  code: python,
  commonChanges: [
    { name: "Block size", text: "Change the block and reversed lengths together." },
    { name: "Tail rule", text: "Handle the final short block separately." },
  ],
  patterns: [
    { name: "Stride of 2k", text: "Move the start by twice k each time." },
    { name: "Slice and reverse", text: "Reverse only the slice from the start to start plus k." },
  ],
};
