// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "String",
  pattern: "Word-sized sliding window",
  templateName: "word-window-count",
  title: "Substring with Concatenation of All Words",
  similarProblems: [
    { number: 76, title: "Minimum Window Substring", relation: 'similar_to', pattern: "word-sized sliding window" },
    { number: 438, title: "Find All Anagrams in a String", relation: 'similar_to', pattern: "word-sized sliding window" },
    { number: 3, title: "Longest Substring Without Repeating Characters", relation: 'similar_to', pattern: "word-sized sliding window" },
  ],
  code: python,
  commonChanges: [
    { name: "Offsets", text: "Run the window once for each start offset inside a word length." },
    { name: "Count map", text: "Keep a word count and shrink the window when a word is over-used." },
  ],
  patterns: [
    { name: "Fixed word length", text: "All words share one length, so the text can be read in whole words." },
    { name: "Count comparison", text: "Compare counts of words instead of letters." },
  ],
};
