// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Base conversion",
  templateName: "problem1271-main",
  title: "Hexspeak",
  similarProblems: [
    {
      "number": 168,
      "title": "Excel Sheet Column Title",
      "relation": "similar_to",
      "pattern": "base conversion"
    },
    {
      "number": 405,
      "title": "Convert a Number to Hexadecimal",
      "relation": "similar_to",
      "pattern": "hex conversion"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Different alphabet", text: "Change the digit map for other letter rules." },
    { name: "Reject invalid digits", text: "Return an error as soon as a forbidden digit appears." },
  ],
  patterns: [
    { name: "Repeated division", text: "Divide by 16 and collect remainders." },
    { name: "Digit map", text: "Map each remainder through a lookup." },
  ],
};
