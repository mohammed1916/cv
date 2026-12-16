// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Digit count, then binary search",
  templateName: "digit-count-then-binary-search",
  title: "Smallest Good Base",
  similarProblems: [
    { number: 69, title: "Sqrt(x)", relation: 'similar_to', pattern: "digit count, then binary search" },
    { number: 367, title: "Valid Perfect Square", relation: 'similar_to', pattern: "digit count, then binary search" },
  ],
  code: python,
  commonChanges: [
    { name: "Allowed digits", text: "Change the digit pattern and the geometric sum formula changes with it." },
    { name: "Search bound", text: "The base for m digits is at most the m-1 th root of n." },
  ],
  patterns: [
    { name: "Geometric series", text: "All-ones in base b of length m equals the sum of powers of b." },
    { name: "Binary search the base", text: "For each length the sum grows with b, so the base is found by halving." },
  ],
};
