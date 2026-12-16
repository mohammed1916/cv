// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Expand pairs",
  templateName: "problem1313-main",
  title: "Decompress Run-Length Encoded List",
  similarProblems: [
    {
      "number": 443,
      "title": "String Compression",
      "relation": "similar_to",
      "pattern": "run-length data"
    },
    {
      "number": 38,
      "title": "Count and Say",
      "relation": "similar_to",
      "pattern": "run-length encoding"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Compress instead", text: "Reverse the process to build the pairs." },
    { name: "Lazy expansion", text: "Return an iterator that yields values." },
  ],
  patterns: [
    { name: "Pairs of two", text: "Step by two over frequency and value." },
    { name: "Extend the output", text: "Add the repeated value to the list." },
  ],
};
