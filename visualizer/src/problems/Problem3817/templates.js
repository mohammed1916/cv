import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "String",
  pattern: "Check a window against the index text",
  templateName: "index-digit-check",
  title: "Good indices in a digit string",
  similarProblems: [
    { number: 28, title: "Find the Index of the First Occurrence in a String", relation: "similar_to", pattern: "compare a slice of the string with a target text" },
    { number: 1455, title: "Check If a Word Occurs As a Prefix of Any Word in a Sentence", relation: "similar_to", pattern: "compare a short slice with a given word" },
  ],
  code: python,
  commonChanges: [
    { name: "Text of the index", text: "Use another base or fixed width for the index text and the slice length changes with it." },
    { name: "Where the match must sit", text: "Require the match to start at the index rather than end there, and shift the slice start." },
    { name: "Output", text: "Return a count or the first good index when the statement asks for that instead of the full list." },
  ],
  patterns: [
    { name: "One pass over indices", text: "Each index is tested alone, so the loop is linear in the string length times the digit count." },
    { name: "Bounds first", text: "If the index text is longer than the prefix available, the slice would start before 0, so skip it." },
  ],
};
