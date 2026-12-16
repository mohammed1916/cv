// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "First non-a",
  templateName: "problem1328-first-non-a",
  title: "Break a Palindrome",
  similarProblems: [
    { number: 680, title: "Valid Palindrome II", relation: 'similar_to', pattern: "palindrome checks" },
    { number: 125, title: "Valid Palindrome", relation: 'similar_to', pattern: "mirror comparison" },
    { number: 5, title: "Longest Palindromic Substring", relation: 'similar_to', pattern: "palindrome structure" },
  ],
  code: python,
  commonChanges: [
    { name: "Which half", text: "Only the first half needs a check, since the second half mirrors it." },
    { name: "All a", text: "If every letter is a, change the last letter to b." },
  ],
  patterns: [
    { name: "First non-a", text: "Change the first non-a in the first half to a." },
    { name: "Single letter", text: "A one-letter palindrome cannot be broken, so return an empty string." },
  ],
};
