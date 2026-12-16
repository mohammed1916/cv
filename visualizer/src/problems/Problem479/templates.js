// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Palindrome construction, then factor test",
  templateName: "palindrome-construction-then-factor-test",
  title: "Largest Palindrome Product",
  similarProblems: [
    { number: 9, title: "Palindrome Number", relation: 'similar_to', pattern: "palindrome construction, then factor test" },
    { number: 906, title: "Super Palindromes", relation: 'similar_to', pattern: "palindrome construction, then factor test" },
  ],
  code: python,
  commonChanges: [
    { name: "Digit count", text: "The upper and lower factor limits follow from n, so change them with n." },
    { name: "Search order", text: "Walk palindromes downward so the first valid one is the largest." },
  ],
  patterns: [
    { name: "Mirror a half", text: "A palindrome is fixed by its left half, so enumerate halves, not products." },
    { name: "Early stop", text: "Stop the factor search once the factor drops below the square root of the candidate." },
  ],
};
