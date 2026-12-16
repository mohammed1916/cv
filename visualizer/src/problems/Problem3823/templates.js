import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "String",
  pattern: "Reverse by character class",
  templateName: "reverse-by-class",
  title: "Reverse letters then special characters in a string",
  similarProblems: [
    { number: 345, title: "Reverse Vowels of a String", relation: "similar_to", pattern: "reverse one class of characters, leave the rest in place" },
    { number: 917, title: "Reverse Only Letters", relation: "similar_to", pattern: "two pointers that skip characters outside the class" },
  ],
  code: python,
  commonChanges: [
    { name: "Different classes", text: "Replace the letter test with digits or vowels; each class gets its own position list." },
    { name: "Two-pointer version", text: "Reverse one class in place with two pointers that skip the other characters." },
    { name: "Order of the passes", text: "Because the classes occupy disjoint positions, the two reversals can run in any order." },
  ],
  patterns: [
    { name: "Positions per class", text: "Record the positions of each class, reverse that class values, then write back." },
    { name: "Edge cases", text: "A string with only letters or only specials needs just one reversal; the other list is empty." },
  ],
};
