// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Insert a space before each listed index of the original string.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1768, title: "Merge Strings Alternately", relation: 'similar_to', pattern: "build a result with two pointers" },
  { number: 392, title: "Is Subsequence", relation: 'similar_to', pattern: "one pointer walks a second" },
  { number: 443, title: "String Compression", relation: 'similar_to', pattern: "build output while scanning" },
];

export const template = {
  category: "Two pointers",
  pattern: "Merge by position",
  templateName: "two-pointer-build",
  title: "Adding Spaces to a String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different separator", text: "Append any string at those indices." },
    { name: "Remove at indices", text: "Skip characters at the listed indices instead." },
  ],
  patterns: [
    { name: "Pointer into the list", text: "Advance a second pointer only when its index matches." },
    { name: "Append once", text: "Build the output in one pass." },
  ],
};
