import { python as SOLUTION } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Array',
  pattern: 'Linear scan',
  templateName: 'approach-linear-scan',
  title: 'Find Words Containing Character',
  similarProblems: [
    { number: 1160, title: "Find Words That Can Be Formed by Characters", relation: "similar_to", pattern: "check each word for a character condition" },
    { number: 2000, title: "Reverse Prefix of Word", relation: "similar_to", pattern: "find a character in a string" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Several characters", text: "Test that the word contains all given characters with all()." },
    { name: "Count instead", text: "Return the number of matching words by taking the length of the result." },
  ],
  patterns: [
    { name: "One pass", text: "Check each word once and keep its index if it holds the character." },
    { name: "Empty result", text: "If no word contains the character, return an empty list." },
  ],
};
