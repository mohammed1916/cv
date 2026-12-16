import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "String",
  pattern: "Trim from the end",
  templateName: "trim-suffix-class",
  title: "Trim trailing vowels",
  similarProblems: [
    { number: 1119, title: "Remove Vowels from a String", relation: "similar_to", pattern: "test characters for vowels" },
    { number: 2000, title: "Reverse Prefix of Word", relation: "similar_to", pattern: "find a boundary in a string and cut there" },
  ],
  code: python,
  commonChanges: [
    { name: "Trim leading vowels", text: "Walk from the front instead and cut the prefix." },
    { name: "Other character set", text: "Replace the vowel set with the statement set, such as digits." },
    { name: "Both ends", text: "Trim from both ends and return the middle slice." },
  ],
  patterns: [
    { name: "Move the end pointer", text: "Step the end back while the last kept character is a vowel." },
    { name: "Edge cases", text: "All vowels give an empty string; no trailing vowel leaves the string unchanged." },
  ],
};
