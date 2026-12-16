import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Array",
  pattern: "Copy then append reversed",
  templateName: "problem3925-main",
  title: "Concatenate Array With Reverse",
  similarProblems: [
    { number: 1929, title: "Concatenation of Array", relation: "variation_of", pattern: "append a second copy of an array" },
    { number: 344, title: "Reverse String", relation: "similar_to", pattern: "read an array from the end to the start" },
  ],
  code: python,
  commonChanges: [
    { name: "Plain copy", text: "Append the array in the same order for the plain concatenation." },
    { name: "Reverse first", text: "Append the reversed array first, then the original." },
    { name: "Slicing", text: "Write nums + nums[::-1] in one expression." },
  ],
  patterns: [
    { name: "Two loops", text: "The first loop copies forward, the second copies backward." },
    { name: "Output length", text: "The result has twice the original length." },
  ],
};
