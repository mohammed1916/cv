// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Binary Search",
  pattern: "Binary search on the answer",
  templateName: "sqrt-binary-search",
  title: "Sqrt(x)",
  similarProblems: [
    { number: 50, title: "Pow(x, n)", relation: 'similar_to', pattern: "binary search on the answer" },
    { number: 367, title: "Valid Perfect Square", relation: 'similar_to', pattern: "binary search on the answer" },
    { number: 441, title: "Arranging Coins", relation: 'similar_to', pattern: "binary search on the answer" },
  ],
  code: python,
  commonChanges: [
    { name: "Cube root", text: "Search for the largest value whose cube fits." },
    { name: "Perfect square test", text: "Return true only if the found value squared equals x." },
  ],
  patterns: [
    { name: "Monotone check", text: "Squares grow with the value, so the answer range can be halved." },
    { name: "Safe comparison", text: "Compare mid against x divided by mid to avoid overflow." },
  ],
};
