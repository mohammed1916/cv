// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Strings",
  pattern: "Scan with lookahead",
  templateName: "problem1309-main",
  title: "Decrypt String from Alphabet to Integer Mapping",
  similarProblems: [
    {
      "number": 394,
      "title": "Decode String",
      "relation": "similar_to",
      "pattern": "parsing coded strings"
    },
    {
      "number": 8,
      "title": "String to Integer (atoi)",
      "relation": "similar_to",
      "pattern": "character parsing"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Right to left", text: "Scan from the end so the hash is seen first." },
    { name: "Other code", text: "Replace the letter map with another mapping." },
  ],
  patterns: [
    { name: "Look ahead two", text: "If the character two ahead is a hash, read two digits." },
    { name: "Offset to a letter", text: "Digit minus one added to a." },
  ],
};
