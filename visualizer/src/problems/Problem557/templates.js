// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Two pointers",
  pattern: "Reverse each word in place",
  templateName: "reverse-each-word-in-place",
  title: "Reverse Words in a String III",
  similarProblems: [
    { number: 151, title: "Reverse Words in a String", relation: 'similar_to', pattern: "reverse each word in place" },
    { number: 186, title: "Reverse Words in a String II", relation: 'similar_to', pattern: "reverse each word in place" },
    { number: 344, title: "Reverse String", relation: 'similar_to', pattern: "reverse each word in place" },
  ],
  code: python,
  commonChanges: [
    { name: "Whole string", text: "Reverse the whole string and then each word to reverse the word order." },
    { name: "In place", text: "Use a character array to avoid extra copies." },
  ],
  patterns: [
    { name: "Word boundaries", text: "A word ends at a space or the end of the string." },
    { name: "Swap ends", text: "Swap the first and last letters and move inward." },
  ],
};
