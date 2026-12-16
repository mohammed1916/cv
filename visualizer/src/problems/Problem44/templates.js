// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Prefix match table",
  templateName: "wildcard-prefix-table",
  title: "Wildcard Matching",
  similarProblems: [
    { number: 10, title: "Regular Expression Matching", relation: 'similar_to', pattern: "prefix match table" },
    { number: 72, title: "Edit Distance", relation: 'similar_to', pattern: "prefix match table" },
    { number: 97, title: "Interleaving String", relation: 'similar_to', pattern: "prefix match table" },
  ],
  code: python,
  commonChanges: [
    { name: "Greedy version", text: "Remember the last star and retry from it on a mismatch." },
    { name: "Different star", text: "If the star repeats the previous letter instead, use the regular expression table rule." },
  ],
  patterns: [
    { name: "Prefix states", text: "Each cell says whether a text prefix matches a pattern prefix." },
    { name: "Star choices", text: "A star either matches nothing or extends one more character." },
  ],
};
